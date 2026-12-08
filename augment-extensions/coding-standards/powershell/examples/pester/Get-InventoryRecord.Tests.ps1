BeforeAll {
    . (Join-Path $PSScriptRoot 'Get-InventoryRecord.ps1')
}

Describe 'Get-InventoryRecord' {
    It 'maps the fixture response and makes one expected GET request' {
        Mock Invoke-RestMethod {
            [pscustomobject]@{
                id   = 'widget-1'
                name = 'Sample widget'
            }
        }

        $record = Get-InventoryRecord -RecordId 'widget-1' -BaseUri ([uri]'https://inventory.example.invalid/')

        $record | Should -BeOfType [pscustomobject]
        $record.Id | Should -Be 'widget-1'
        $record.Name | Should -Be 'Sample widget'
        Should -Invoke Invoke-RestMethod -Times 1 -Exactly -ParameterFilter {
            $Method -eq 'Get' -and $Uri.ToString() -eq 'https://inventory.example.invalid/records/widget-1'
        }
    }

    It 'rejects an invalid identifier without calling the external boundary' {
        Mock Invoke-RestMethod {
            throw 'Unexpected provider call in invalid identifier test.'
        }

        { Get-InventoryRecord -RecordId 'widget/1' } | Should -Throw
        Should -Invoke Invoke-RestMethod -Times 0 -Exactly
    }

    It 'rejects a provider response that has no identifier' {
        Mock Invoke-RestMethod {
            [pscustomobject]@{ name = 'Missing identifier' }
        }

        {
            Get-InventoryRecord -RecordId 'widget-1'
        } | Should -Throw -ExpectedMessage '*has no id*'
    }

    It 'surfaces provider failures to the caller' {
        Mock Invoke-RestMethod {
            throw 'Fixture provider failure.'
        }

        {
            Get-InventoryRecord -RecordId 'widget-1'
        } | Should -Throw -ExpectedMessage '*Fixture provider failure*'
    }
}
