function Get-InventoryRecord {
    [CmdletBinding()]
    param (
        [Parameter(Mandatory = $true)]
        [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*$')]
        [string] $RecordId,

        [Parameter()]
        [uri] $BaseUri = [uri]'https://inventory.example.invalid/'
    )

    $escapedId = [uri]::EscapeDataString($RecordId)
    $requestUri = '{0}/records/{1}' -f $BaseUri.AbsoluteUri.TrimEnd('/'), $escapedId
    $response = Invoke-RestMethod -Uri $requestUri -Method Get -ErrorAction Stop

    if ($null -eq $response -or [string]::IsNullOrWhiteSpace([string] $response.id)) {
        throw [System.IO.InvalidDataException]::new(
            "Inventory response for '$RecordId' has no id."
        )
    }

    [pscustomobject]@{
        Id   = [string] $response.id
        Name = [string] $response.name
    }
}
