$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'package.mjs')
if ($LASTEXITCODE -ne 0) { throw 'Release failed. Review the output before publishing.' }
