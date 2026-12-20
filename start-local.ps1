# faitan-web/start-local.ps1
# Zero-dependency local Windows server for FAITAN Loader Platform (http://localhost:3000)
# Run: powershell -ExecutionPolicy Bypass -File start-local.ps1

param(
    [int]$Port = 3000
)

$ErrorActionPreference = 'Stop'
$RootDir   = Split-Path -Parent $MyInvocation.MyCommand.Path
$PublicDir = Join-Path $RootDir 'public'
$DataDir   = Join-Path $RootDir 'data'
$DbPath    = Join-Path $DataDir 'db.json'
$Secret    = 'faitan-local-secret-key-2026'

if (!(Test-Path $DataDir)) { New-Item -ItemType Directory -Force -Path $DataDir | Out-Null }

function Get-LoaderBinaryPath {
    $candidates = @(
        (Join-Path $RootDir 'releases\Faitan.exe'),
        (Join-Path $RootDir '..\Faitan.exe')
    )
    foreach ($p in $candidates) {
        if (Test-Path $p -PathType Leaf) { return (Resolve-Path $p).Path }
    }
    return $null
}

function Get-BinaryMeta {
    $p = Get-LoaderBinaryPath
    if (!$p) { return @{ size = 0; sha256 = $null; path = $null } }
    $fi = Get-Item $p
    $h = (Get-FileHash -Path $p -Algorithm SHA256).Hash.ToLower()
    return @{ size = [long]$fi.Length; sha256 = $h; path = $p }
}

function Get-Sha256Hex([string]$Text) {
    $sha = [System.Security.Cryptography.SHA256]::Create()
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
    $hash = $sha.ComputeHash($bytes)
    return ([BitConverter]::ToString($hash) -replace '-', '').ToLower()
}

function Hash-Password([string]$Password) {
    $salt = [Guid]::NewGuid().ToString('N')
    $digest = Get-Sha256Hex ($salt + ':' + $Password + ':' + $Secret)
    return "sha256:${salt}:${digest}"
}

function Verify-Password([string]$Password, [string]$Stored) {
    if (!$Stored) { return $false }
    $parts = $Stored -split ':'
    if ($parts.Length -eq 3 -and $parts[0] -eq 'sha256') {
        $check = Get-Sha256Hex ($parts[1] + ':' + $Password + ':' + $Secret)
        return $check -eq $parts[2]
    }
    return $false
}

function New-Token([string]$Username, [string]$Role) {
    $exp = [DateTimeOffset]::UtcNow.AddDays(7).ToUnixTimeMilliseconds()
    $payload = (@{ u = $Username; r = $Role; exp = $exp } | ConvertTo-Json -Compress)
    $b64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($payload)).TrimEnd('=').Replace('+','-').Replace('/','_')
    $sig = Get-Sha256Hex ($b64 + '.' + $Secret)
    return "$b64.$sig"
}

function Read-Token([string]$Token) {
    if (!$Token -or !$Token.Contains('.')) { return $null }
    $parts = $Token.Split('.', 2)
    $expected = Get-Sha256Hex ($parts[0] + '.' + $Secret)
    if ($parts[1] -ne $expected) { return $null }
    $b64 = $parts[0].Replace('-','+').Replace('_','/')
    while ($b64.Length % 4 -ne 0) { $b64 += '=' }
    try {
        $json = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($b64))
        $obj = $json | ConvertFrom-Json
        if ($obj.exp -and [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds() -gt [long]$obj.exp) { return $null }
        return $obj
    } catch { return $null }
}

function New-LicenseCode([string]$Prefix = 'FAITAN') {
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $segs = @()
    for ($i = 0; $i -lt 3; $i++) {
        $b = New-Object byte[] 2
        $rng.GetBytes($b)
        $segs += ([BitConverter]::ToString($b) -replace '-', '').ToUpper()
    }
    return "$Prefix-$($segs[0])-$($segs[1])-$($segs[2])"
}

function Load-Db {
    if (Test-Path $DbPath) {
        return (Get-Content -Raw -Path $DbPath -Encoding UTF8 | ConvertFrom-Json)
    }
    $now = [DateTime]::UtcNow.ToString('o')
    $bin = Get-BinaryMeta
    $init = [pscustomobject]@{
        status = [pscustomobject]@{
            state = 'operational'
            note = 'All systems operational — in-match live build verified'
            activeSessions = 1
        }
        releases = @(
            [pscustomobject]@{
                id = 'rel-210'
                version = '2.1.0'
                channel = 'stable'
                fileName = 'Faitan.exe'
                fileSize = $bin.size
                sha256 = $bin.sha256
                changelog = "- Full in-match map entity pointer decoding (ClientApp + 0xFC0)`n- Direct CameraBase ViewProj matrix projection for all camera angles`n- Combatant classification (players & bots), vehicle offset tracking & teammate filter`n- Live HP, name, and dead-state read from entity dictionary`n- Click-through WS_EX_NOACTIVATE overlay with stream-proof mode"
                isMandatory = $false
                isActiveLatest = $true
                downloadCount = 0
                createdAt = $now
            }
        )
        users = @(
            [pscustomobject]@{
                username = 'admin'
                role = 'admin'
                passwordHash = (Hash-Password 'faitanadmin123')
                suspended = $false
                config = [pscustomobject]@{}
                createdAt = $now
            }
        )
        licenses = @(
            [pscustomobject]@{
                id = 'lic-1'
                key = 'FAITAN-VIP1-2026-DEMO'
                tier = 'VIP'
                durationDays = 30
                status = 'unused'
                ownerUsername = $null
                expiresAt = $null
                createdAt = $now
            },
            [pscustomobject]@{
                id = 'lic-2'
                key = 'FAITAN-LIFE-2026-DEMO'
                tier = 'Lifetime'
                durationDays = 3650
                status = 'unused'
                ownerUsername = $null
                expiresAt = $null
                createdAt = $now
            }
        )
        resetCodes = @()
        logs = @(
            [pscustomobject]@{ time = $now; event = 'SYSTEM_INIT'; actor = 'system'; detail = 'FAITAN local platform initialized.' }
        )
    }
    ($init | ConvertTo-Json -Depth 10) | Set-Content -Path $DbPath -Encoding UTF8
    return $init
}

$script:Db = Load-Db

function Save-Db {
    ($script:Db | ConvertTo-Json -Depth 10) | Set-Content -Path $DbPath -Encoding UTF8
}

function Add-AuditLog([string]$EventName, [string]$Actor, [string]$Detail) {
    $entry = [pscustomobject]@{ time = [DateTime]::UtcNow.ToString('o'); event = $EventName; actor = $Actor; detail = $Detail }
    $list = New-Object System.Collections.ArrayList
    [void]$list.Add($entry)
    foreach ($l in $script:Db.logs) { if ($list.Count -lt 150) { [void]$list.Add($l) } }
    $script:Db.logs = @($list)
    Save-Db
}

function Send-Json($Response, [int]$StatusCode, $Obj) {
    $json = $Obj | ConvertTo-Json -Depth 10 -Compress
    $bytes = [Text.Encoding]::UTF8.GetBytes($json)
    $Response.StatusCode = $StatusCode
    $Response.ContentType = 'application/json; charset=utf-8'
    $Response.Headers['Cache-Control'] = 'no-store'
    $Response.ContentLength64 = $bytes.Length
    $Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $Response.OutputStream.Close()
}

function Read-JsonBody($Request) {
    $sr = New-Object System.IO.StreamReader($Request.InputStream, $Request.ContentEncoding)
    $raw = $sr.ReadToEnd()
    $sr.Close()
    if ([string]::IsNullOrWhiteSpace($raw)) { return $null }
    return ($raw | ConvertFrom-Json)
}

function Get-AuthUser($Request) {
    $tok = $null
    $auth = $Request.Headers['Authorization']
    if ($auth -and $auth.StartsWith('Bearer ')) { $tok = $auth.Substring(7).Trim() }
    if (!$tok -and $Request.QueryString['token']) { $tok = $Request.QueryString['token'] }
    $payload = Read-Token $tok
    if (!$payload) { return $null }
    $u = $script:Db.users | Where-Object { $_.username -ieq $payload.u } | Select-Object -First 1
    if (!$u -or $u.suspended) { return $null }
    return $u
}

function Sanitize-User($User) {
    $lic = $script:Db.licenses | Where-Object { $_.ownerUsername -and ($_.ownerUsername -ieq $User.username) } | Select-Object -First 1
    return [pscustomobject]@{
        username = $User.username
        role = $User.role
        suspended = [bool]$User.suspended
        config = $User.config
        createdAt = $User.createdAt
        license = $lic
    }
}

$MimeMap = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.ico'  = 'image/x-icon'
    '.json' = 'application/json; charset=utf-8'
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:${Port}/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host ""
Write-Host "  ======================================================" -ForegroundColor Cyan
Write-Host "   FAITAN Loader Web Platform running at $prefix" -ForegroundColor Cyan
Write-Host "   Admin Login : admin / faitanadmin123" -ForegroundColor Gray
Write-Host "   Demo Keys   : FAITAN-VIP1-2026-DEMO | FAITAN-LIFE-2026-DEMO" -ForegroundColor Gray
Write-Host "   Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host "  ======================================================" -ForegroundColor Cyan
Write-Host ""

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        $path = $req.Url.AbsolutePath
        $method = $req.HttpMethod

        try {
            if ($method -eq 'GET' -and $path -eq '/api/v1/public/loader') {
                $bin = Get-BinaryMeta
                if ($script:Db.releases.Count -gt 0 -and $bin.path) {
                    $script:Db.releases[0].fileSize = $bin.size
                    $script:Db.releases[0].sha256 = $bin.sha256
                }
                Send-Json $res 200 @{
                    status = $script:Db.status
                    latestRelease = ($script:Db.releases | Select-Object -First 1)
                    recentReleases = @($script:Db.releases | Select-Object -First 8)
                }
                continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/license-login') {
                $body = Read-JsonBody $req
                $cleanKey = ([string]$body.licenseKey).Trim().ToUpper()
                $cleanHwid = ([string]$body.hwid).Trim()
                if ($cleanHwid.Length -gt 64) { $cleanHwid = $cleanHwid.Substring(0, 64) }
                if ([string]::IsNullOrWhiteSpace($cleanKey)) { Send-Json $res 400 @{ error = 'Enter a license key.' }; continue }
                $lic = $script:Db.licenses | Where-Object { $_.key -ieq $cleanKey } | Select-Object -First 1
                if (!$lic) { Send-Json $res 401 @{ error = 'Invalid license key.' }; continue }
                if ($lic.status -eq 'revoked') { Send-Json $res 403 @{ error = 'License key has been revoked.' }; continue }
                if ($lic.expiresAt) {
                    $expTime = [DateTimeOffset]::Parse([string]$lic.expiresAt)
                    if ([DateTimeOffset]::UtcNow -gt $expTime) {
                        $lic.status = 'expired'; Save-Db
                        Send-Json $res 403 @{ error = 'License key has expired.' }; continue
                    }
                }
                $existingHwid = if ($lic.PSObject.Properties['hwid']) { [string]$lic.hwid } else { '' }
                if ($existingHwid -and $cleanHwid -and ($existingHwid -ne $cleanHwid)) {
                    Send-Json $res 403 @{ error = 'License is bound to another PC (HWID mismatch).' }; continue
                }
                if ($lic.status -eq 'unused') {
                    $lic.status = 'active'
                    if ($lic.tier -ne 'Lifetime' -and !$lic.expiresAt) {
                        $lic.expiresAt = [DateTime]::UtcNow.AddDays([int]$lic.durationDays).ToString('o')
                    }
                }
                if (!$existingHwid -and $cleanHwid) {
                    if ($lic.PSObject.Properties['hwid']) { $lic.hwid = $cleanHwid }
                    else { $lic | Add-Member -NotePropertyName 'hwid' -NotePropertyValue $cleanHwid }
                }
                $actorName = if ($lic.ownerUsername) { [string]$lic.ownerUsername } else { $cleanKey }
                Add-AuditLog 'CLIENT_AUTH' $actorName "Loader authenticated ($($lic.tier))"
                Send-Json $res 200 @{
                    ok = $true
                    key = $lic.key
                    tier = $lic.tier
                    status = $lic.status
                    expiresAt = if ($lic.expiresAt) { [string]$lic.expiresAt } else { 'Lifetime' }
                    owner = if ($lic.ownerUsername) { [string]$lic.ownerUsername } else { 'Licensed User' }
                }
                continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/login') {
                $body = Read-JsonBody $req
                $u = $script:Db.users | Where-Object { $_.username -ieq [string]$body.identifier } | Select-Object -First 1
                if (!$u -or !(Verify-Password ([string]$body.password) ([string]$u.passwordHash))) {
                    Send-Json $res 401 @{ error = 'Invalid username or password.' }; continue
                }
                if ($u.suspended) { Send-Json $res 403 @{ error = 'Account is suspended.' }; continue }
                $tok = New-Token $u.username $u.role
                Add-AuditLog 'LOGIN' $u.username "Signed in ($($u.role))"
                Send-Json $res 200 @{ token = $tok; user = (Sanitize-User $u) }; continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/register') {
                $body = Read-JsonBody $req
                $uname = ([string]$body.username).Trim()
                $pw = [string]$body.password
                $key = ([string]$body.licenseKey).Trim().ToUpper()
                if ($uname -notmatch '^[a-zA-Z0-9._-]{3,32}$') { Send-Json $res 400 @{ error = 'Username must be 3-32 letters, numbers, . _ -' }; continue }
                if ($pw.Length -lt 8) { Send-Json $res 400 @{ error = 'Password must be at least 8 characters.' }; continue }
                if ($script:Db.users | Where-Object { $_.username -ieq $uname }) { Send-Json $res 409 @{ error = 'Username is already taken.' }; continue }
                $lic = $script:Db.licenses | Where-Object { $_.key -ieq $key } | Select-Object -First 1
                if (!$lic -or $lic.status -ne 'unused' -or $lic.ownerUsername) { Send-Json $res 400 @{ error = 'Invalid or already claimed license key.' }; continue }

                $now = [DateTime]::UtcNow
                $newUser = [pscustomobject]@{
                    username = $uname; role = 'customer'; passwordHash = (Hash-Password $pw)
                    suspended = $false; config = [pscustomobject]@{}; createdAt = $now.ToString('o')
                }
                $lic.status = 'active'
                $lic.ownerUsername = $uname
                if ($lic.tier -ne 'Lifetime') { $lic.expiresAt = $now.AddDays([int]$lic.durationDays).ToString('o') }
                $script:Db.users = @($script:Db.users) + $newUser
                Add-AuditLog 'REGISTER' $uname "Activated $($lic.tier) key $($lic.key)"
                $tok = New-Token $newUser.username $newUser.role
                Send-Json $res 201 @{ token = $tok; user = (Sanitize-User $newUser) }; continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/reset-password') {
                $body = Read-JsonBody $req
                $uname = ([string]$body.username).Trim()
                $code = ([string]$body.code).Trim().ToUpper()
                $npw = [string]$body.newPassword
                if ($npw.Length -lt 8) { Send-Json $res 400 @{ error = 'Password must be at least 8 characters.' }; continue }
                $match = $script:Db.resetCodes | Where-Object { $_.username -ieq $uname -and $_.code -ieq $code } | Select-Object -First 1
                if (!$match) { Send-Json $res 400 @{ error = 'Invalid username or reset code.' }; continue }
                $u = $script:Db.users | Where-Object { $_.username -ieq $match.username } | Select-Object -First 1
                $u.passwordHash = Hash-Password $npw
                $script:Db.resetCodes = @($script:Db.resetCodes | Where-Object { !($_.username -ieq $uname -and $_.code -ieq $code) })
                Add-AuditLog 'PASSWORD_RESET' $u.username 'Password reset with one-time code.'
                Send-Json $res 200 @{ ok = $true }; continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/logout') { Send-Json $res 200 @{ ok = $true }; continue }

            if ($method -eq 'GET' -and $path -eq '/api/v1/auth/me') {
                $u = Get-AuthUser $req
                if (!$u) { Send-Json $res 401 @{ error = 'Unauthorized.' }; continue }
                Send-Json $res 200 @{ user = (Sanitize-User $u) }; continue
            }

            if ($method -eq 'POST' -and $path -eq '/api/v1/auth/change-password') {
                $u = Get-AuthUser $req
                if (!$u) { Send-Json $res 401 @{ error = 'Unauthorized.' }; continue }
                $body = Read-JsonBody $req
                if (!(Verify-Password ([string]$body.currentPassword) ([string]$u.passwordHash))) { Send-Json $res 400 @{ error = 'Current password is incorrect.' }; continue }
                if (([string]$body.newPassword).Length -lt 8) { Send-Json $res 400 @{ error = 'New password must be at least 8 characters.' }; continue }
                $u.passwordHash = Hash-Password ([string]$body.newPassword)
                Add-AuditLog 'PASSWORD_CHANGE' $u.username 'Updated own password.'
                Send-Json $res 200 @{ ok = $true }; continue
            }

            if ($method -eq 'PUT' -and $path -eq '/api/v1/user/config') {
                $u = Get-AuthUser $req
                if (!$u) { Send-Json $res 401 @{ error = 'Unauthorized.' }; continue }
                $body = Read-JsonBody $req
                $u.config = $body.config
                Save-Db
                Send-Json $res 200 @{ ok = $true }; continue
            }

            if ($method -eq 'GET' -and $path -eq '/api/v1/loader/download') {
                $u = Get-AuthUser $req
                if (!$u) { Send-Json $res 401 @{ error = 'Sign in to download Faitan.exe.' }; continue }
                $binPath = Get-LoaderBinaryPath
                if (!$binPath) { Send-Json $res 404 @{ error = 'Faitan.exe not found.' }; continue }
                if ($script:Db.releases.Count -gt 0) { $script:Db.releases[0].downloadCount = [int]$script:Db.releases[0].downloadCount + 1 }
                Add-AuditLog 'DOWNLOAD' $u.username 'Downloaded Faitan.exe'
                $bytes = [System.IO.File]::ReadAllBytes($binPath)
                $res.StatusCode = 200
                $res.ContentType = 'application/octet-stream'
                $res.Headers['Content-Disposition'] = 'attachment; filename="Faitan.exe"'
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
                $res.OutputStream.Close()
                continue
            }

            if ($path.StartsWith('/api/v1/admin/')) {
                $u = Get-AuthUser $req
                if (!$u -or $u.role -ne 'admin') { Send-Json $res 403 @{ error = 'Admin access required.' }; continue }

                if ($method -eq 'GET' -and $path -eq '/api/v1/admin/overview') {
                    Send-Json $res 200 @{
                        licenses = @($script:Db.licenses)
                        accounts = @($script:Db.users | ForEach-Object { [pscustomobject]@{ username = $_.username; role = $_.role; suspended = [bool]$_.suspended; createdAt = $_.createdAt } })
                        releases = @($script:Db.releases)
                        logs = @($script:Db.logs)
                        status = $script:Db.status
                    }
                    continue
                }

                if ($method -eq 'POST' -and $path -eq '/api/v1/admin/licenses') {
                    $body = Read-JsonBody $req
                    $qty = [Math]::Min(25, [Math]::Max(1, [int]$body.count))
                    $tier = if (@('Standard','VIP','Lifetime') -contains $body.tier) { $body.tier } else { 'Standard' }
                    $days = [Math]::Max(1, [int]$body.durationDays)
                    $created = @()
                    for ($i = 0; $i -lt $qty; $i++) {
                        $entry = [pscustomobject]@{
                            id = "lic-$([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds())-$i"
                            key = (New-LicenseCode 'FAITAN'); tier = $tier; durationDays = $days
                            status = 'unused'; ownerUsername = $null; expiresAt = $null; createdAt = [DateTime]::UtcNow.ToString('o')
                        }
                        $created += $entry
                        $script:Db.licenses = @($entry) + @($script:Db.licenses)
                    }
                    Add-AuditLog 'GEN_KEY' $u.username "Generated $qty $tier key(s)"
                    Send-Json $res 201 @{ created = $created }; continue
                }

                if ($method -eq 'POST' -and $path -match '^/api/v1/admin/licenses/([^/]+)/toggle$') {
                    $id = [Uri]::UnescapeDataString($Matches[1])
                    $lic = $script:Db.licenses | Where-Object { $_.id -eq $id } | Select-Object -First 1
                    if (!$lic) { Send-Json $res 404 @{ error = 'License not found.' }; continue }
                    $lic.status = if ($lic.status -eq 'revoked') { if ($lic.ownerUsername) { 'active' } else { 'unused' } } else { 'revoked' }
                    Add-AuditLog 'LICENSE_UPDATE' $u.username "$($lic.key) -> $($lic.status)"
                    Send-Json $res 200 @{ license = $lic }; continue
                }

                if ($method -eq 'POST' -and $path -eq '/api/v1/admin/reset-code') {
                    $body = Read-JsonBody $req
                    $target = $script:Db.users | Where-Object { $_.username -ieq [string]$body.username } | Select-Object -First 1
                    if (!$target) { Send-Json $res 404 @{ error = 'Account not found.' }; continue }
                    $code = New-LicenseCode 'FAITAN-RSET'
                    $script:Db.resetCodes = @($script:Db.resetCodes) + [pscustomobject]@{ username = $target.username; code = $code; createdAt = [DateTime]::UtcNow.ToString('o') }
                    Add-AuditLog 'ISSUE_RESET' $u.username "Issued reset code for $($target.username)"
                    Send-Json $res 201 @{ code = $code }; continue
                }

                if ($method -eq 'POST' -and $path -eq '/api/v1/admin/accounts/toggle') {
                    $body = Read-JsonBody $req
                    $target = $script:Db.users | Where-Object { $_.username -ieq [string]$body.username } | Select-Object -First 1
                    if (!$target -or $target.role -eq 'admin') { Send-Json $res 400 @{ error = 'Cannot modify that account.' }; continue }
                    $target.suspended = ![bool]$target.suspended
                    Add-AuditLog 'ACCOUNT_UPDATE' $u.username "$($target.username) suspended=$($target.suspended)"
                    Send-Json $res 200 @{ ok = $true }; continue
                }

                if ($method -eq 'POST' -and $path -eq '/api/v1/admin/releases') {
                    $body = Read-JsonBody $req
                    foreach ($r in $script:Db.releases) { $r.isActiveLatest = $false }
                    $bin = Get-BinaryMeta
                    $rel = [pscustomobject]@{
                        id = "rel-$([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds())"
                        version = ([string]$body.version).Trim(); channel = [string]$body.channel
                        fileName = ([string]$body.fileName).Trim(); fileSize = $bin.size; sha256 = $bin.sha256
                        changelog = [string]$body.changelog; isMandatory = [bool]$body.isMandatory
                        isActiveLatest = $true; downloadCount = 0; createdAt = [DateTime]::UtcNow.ToString('o')
                    }
                    $script:Db.releases = @($rel) + @($script:Db.releases)
                    Add-AuditLog 'PUBLISH_RELEASE' $u.username "Published v$($rel.version)"
                    Send-Json $res 201 @{ release = $rel }; continue
                }

                if ($method -eq 'PUT' -and $path -eq '/api/v1/admin/status') {
                    $body = Read-JsonBody $req
                    if (@('operational','updating','maintenance') -contains $body.state) { $script:Db.status.state = $body.state }
                    if ($null -ne $body.note) { $script:Db.status.note = ([string]$body.note).Trim() }
                    Add-AuditLog 'STATUS_UPDATE' $u.username "$($script:Db.status.state): $($script:Db.status.note)"
                    Send-Json $res 200 @{ status = $script:Db.status }; continue
                }

                Send-Json $res 404 @{ error = 'Unknown admin endpoint.' }; continue
            }

            # Static files + SPA fallback
            $relPath = if ($path -eq '/') { 'index.html' } else { $path.TrimStart('/') -replace '/', '\' }
            $relPath = $relPath -replace '\.\.', ''
            $fullPath = Join-Path $PublicDir $relPath
            if (!(Test-Path $fullPath -PathType Leaf)) {
                $fullPath = Join-Path $PublicDir 'index.html'
            }
            $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $res.StatusCode = 200
            $res.ContentType = if ($MimeMap.ContainsKey($ext)) { $MimeMap[$ext] } else { 'application/octet-stream' }
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
            $res.OutputStream.Close()
        } catch {
            try { Send-Json $res 500 @{ error = $_.Exception.Message } } catch {}
        }
    }
} finally {
    $listener.Stop()
}
