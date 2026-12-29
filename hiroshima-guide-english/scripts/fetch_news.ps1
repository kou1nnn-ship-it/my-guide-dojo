# 広島・岩国・島根 観光＆趣味ニュース取得スクリプト (Windows標準 PowerShell 5.1 対応)
$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$OutPath = Join-Path $ProjectRoot "news.json"

$Categories = @(
    @{ id = "hiroshima"; label = "広島・廿日市・宮島"; icon = "⛩️"; query = "広島 OR 廿日市 OR 宮島 観光 OR ホテル OR イベント" },
    @{ id = "iwakuni";   label = "岩国・山口";         icon = "🌉"; query = "岩国 OR 錦帯橋 OR 山口県 観光 OR 空港 OR 旅行" },
    @{ id = "shimane";   label = "島根・山陰";         icon = "♨️"; query = "島根 観光 OR 温泉 OR 出雲 OR 石見銀山 OR 旅行" },
    @{ id = "history";   label = "歴史・毛利氏・城";   icon = "🏯"; query = "(毛利元就 OR 広島城 OR 郡山城 OR 安芸高田 OR 厳島) 歴史 OR 城 OR 観光" },
    @{ id = "gourmet";   label = "食べ歩き・グルメ";   icon = "🍽️"; query = "(広島 OR 廿日市 OR 尾道 OR 呉 OR 西条) グルメ OR お好み焼き OR 酒蔵 OR 蒸留所 OR 食べ歩き" },
    @{ id = "onsen";     label = "温泉";               icon = "🛁"; query = "(宮浜温泉 OR 湯来温泉 OR 島根 温泉 OR 広島 温泉 OR 界 宮島) 観光 OR 宿" },
    @{ id = "shrine";    label = "神社仏閣";           icon = "🔔"; query = "(厳島神社 OR 出雲大社 OR 尾道 寺 OR 広島 神社 OR 広島 寺) 観光 OR 行事" },
    @{ id = "bicycle";   label = "自転車・しまなみ";   icon = "🚴"; query = "(しまなみ海道 OR とびしま海道 OR 尾道 OR 廿日市) サイクリング OR 自転車" },
    @{ id = "anime";     label = "アニメ聖地巡礼";     icon = "✨"; query = "(この世界の片隅に 呉 OR ぽんのみち 尾道 OR たまゆら 竹原 OR 広島 アニメ 聖地)" },
    @{ id = "movie";     label = "映画ロケ地・聖地";   icon = "🎬"; query = "(ドライブ・マイ・カー 広島 OR 広島 映画 ロケ地 OR 尾道 映画 OR 島根 映画 ロケ地 OR 山口 映画 ロケ地)" }
)

$MaxItems = 8
$AllItems = New-Object System.Collections.ArrayList
$Errors = New-Object System.Collections.ArrayList

foreach ($cat in $Categories) {
    try {
        $encoded = [System.Uri]::EscapeDataString($cat.query)
        $url = "https://news.google.com/rss/search?q=$encoded&hl=ja&gl=JP&ceid=JP:ja"
        $wc = New-Object System.Net.WebClient
        $wc.Encoding = [System.Text.Encoding]::UTF8
        $wc.Headers.Add("User-Agent", "Mozilla/5.0 (compatible; HiroshimaGuideNewsBot/1.0)")
        $xmlText = $wc.DownloadString($url)
        [xml]$xml = $xmlText

        $seen = @{}
        $catItems = New-Object System.Collections.ArrayList
        $nodes = $xml.SelectNodes("//channel/item")
        foreach ($node in $nodes) {
            $rawTitle = [System.Net.WebUtility]::HtmlDecode([string]$node.title).Trim()
            $link = ([string]$node.link).Trim()
            $pubRaw = ([string]$node.pubDate).Trim()
            $source = ""
            if ($node.source -and $node.source.'#text') {
                $source = [System.Net.WebUtility]::HtmlDecode([string]$node.source.'#text').Trim()
            } elseif ($node.source) {
                $source = [System.Net.WebUtility]::HtmlDecode([string]$node.source).Trim()
            }

            $title = $rawTitle
            if ($source -and $title.EndsWith(" - " + $source)) {
                $title = $title.Substring(0, $title.Length - $source.Length - 3).Trim()
            } elseif (-not $source -and $title.Contains(" - ")) {
                $idx = $title.LastIndexOf(" - ")
                $source = $title.Substring($idx + 3).Trim()
                $title = $title.Substring(0, $idx).Trim()
            }

            $normKey = ($title -replace '\W+', '')
            if ([string]::IsNullOrWhiteSpace($title) -or [string]::IsNullOrWhiteSpace($link) -or $seen.ContainsKey($normKey)) {
                continue
            }
            $seen[$normKey] = $true

            try {
                $dto = [DateTimeOffset]::Parse($pubRaw).ToOffset([TimeSpan]::FromHours(9))
            } catch {
                $dto = [DateTimeOffset]::Now.ToOffset([TimeSpan]::FromHours(9))
            }

            $hashNum = [Math]::Abs($title.GetHashCode()) % 10000000
            [void]$catItems.Add([PSCustomObject]@{
                id          = "$($cat.id)_$hashNum"
                category    = $cat.id
                title       = $title
                source      = if ($source) { $source } else { "Googleニュース" }
                url         = $link
                publishedAt = $dto.ToString("yyyy-MM-dd HH:mm")
                timestamp   = [int64]$dto.ToUnixTimeSeconds()
            })
        }

        $sorted = $catItems | Sort-Object -Property timestamp -Descending | Select-Object -First $MaxItems
        foreach ($it in $sorted) {
            [void]$AllItems.Add($it)
        }
        Write-Host "[OK] $($cat.id) ($($cat.label)): $($sorted.Count) 件"
    } catch {
        $msg = "$($cat.id): $($_.Exception.Message)"
        [void]$Errors.Add($msg)
        Write-Warning $msg
    }
}

if ($AllItems.Count -eq 0 -and (Test-Path -LiteralPath $OutPath)) {
    Write-Warning "取得件数が0件のため既存の news.json を維持します。"
    exit 1
}

$nowJst = [DateTimeOffset]::Now.ToOffset([TimeSpan]::FromHours(9)).ToString("yyyy-MM-dd HH:mm JST")
$catOut = @()
foreach ($c in $Categories) {
    $catOut += [PSCustomObject]@{ id = $c.id; label = $c.label; icon = $c.icon }
}

$payload = [PSCustomObject]@{
    updatedAt  = $nowJst
    categories = $catOut
    items      = @($AllItems)
    errors     = @($Errors)
}

$json = $payload | ConvertTo-Json -Depth 6
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($OutPath, $json, $utf8NoBom)
Write-Host "[DONE] 合計 $($AllItems.Count) 件を保存しました: $OutPath"
