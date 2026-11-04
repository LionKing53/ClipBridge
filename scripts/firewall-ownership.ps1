function Test-ClipBridgeRuleOwnership {
    param($Rule, [string[]]$Programs, [string]$ExpectedRuntime)
    $ownedName = $Rule.Name -cmatch '^(ClipBridge|PanoKopru)-(Local-(HTTPS|mDNS)|Network-[a-f0-9]{32}-(HTTPS|mDNS))$' -or $Rule.Name -cmatch '^ClipBridge-Network-[a-f0-9]{32}-Certificate$'
    $matchedGroup = ($Rule.Group -ceq 'ClipBridge' -and $Rule.Name.StartsWith('ClipBridge-')) -or ($Rule.Group -ceq 'PanoKopru' -and $Rule.Name.StartsWith('PanoKopru-'))
    return ($ownedName -and $matchedGroup -and $Programs.Count -eq 1 -and $Programs[0] -ieq $ExpectedRuntime)
}

# Pure policy predicate; safe to test with synthetic objects, no Windows reads.
function Test-ClipBridgeCertificateNetwork {
    param($Configuration, $Entry, $NetworkProfile)
    if (!$Configuration.enabled -or $Configuration.setupPending -or [string]$NetworkProfile.NetworkCategory -cne 'Private' -or
        [string]$Entry.id -notmatch '^\{[a-fA-F0-9-]{36}\}$' -or [string]$NetworkProfile.InstanceID -ine [string]$Entry.id -or
        [string]$NetworkProfile.Name -cne [string]$Entry.name -or [string]$NetworkProfile.InterfaceAlias -cne [string]$Entry.interfaceAlias) { return $false }
    $approved = if ($null -ne $Configuration.trustedNetworks) { @($Configuration.trustedNetworks) } else { @($Configuration.home) + @($Configuration.additionalNetworks) }
    $certificateMatches = @($approved | Where-Object { $_ -and [string]$_.id -ieq [string]$Entry.id -and [string]$_.name -ceq [string]$Entry.name -and (!$_.interfaceAlias -or [string]$_.interfaceAlias -ceq [string]$Entry.interfaceAlias) -and (!$_.interfaceDescription -or [string]$_.interfaceDescription -ceq [string]$Entry.interfaceDescription) })
    return $certificateMatches.Count -eq 1
}
