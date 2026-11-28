[CmdletBinding()]
param(
    [Parameter(Mandatory)] [string]$Phase,
    [Parameter(Mandatory)] [string]$TaskDescription,
    [Parameter(Mandatory)] [string]$ModelMetadata,
    [Parameter(Mandatory)] [string]$ReasoningEffort,
    [Parameter(Mandatory)] [string]$ConfigurationJustification,
    [Parameter(Mandatory)] [string]$Outcome,
    [Parameter(Mandatory)] [string]$Verification,
    [string]$RelatedCommit = "pending"
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$registerPath = Join-Path $projectRoot 'evidence/SESSION_REGISTER.csv'

foreach ($value in @($Phase, $TaskDescription, $ModelMetadata, $ReasoningEffort, $ConfigurationJustification, $Outcome, $Verification)) {
    if ([string]::IsNullOrWhiteSpace($value)) { throw 'Required session fields must not be empty.' }
}

$row = [pscustomobject]@{
    session_date = (Get-Date).ToString('yyyy-MM-dd')
    phase = $Phase
    task_description = $TaskDescription
    model_metadata = $ModelMetadata
    reasoning_effort = $ReasoningEffort
    configuration_justification = $ConfigurationJustification
    outcome = $Outcome
    verification = $Verification
    related_commit = $RelatedCommit
    human_review_status = 'pending'
}

$row | Export-Csv -LiteralPath $registerPath -Append -NoTypeInformation
Write-Output "Recorded a pending-review session entry in $registerPath"
