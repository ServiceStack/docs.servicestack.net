using System.Text;
using System.Text.RegularExpressions;

namespace MyApp;

/// <summary>
/// The Markdown source of each page, published at its URL + .md and used by /llms.txt and /llms-full.txt
/// </summary>
public static partial class MarkdownSource
{
    [GeneratedRegex(@"\A\uFEFF?---[ \t]*\r?\n.*?\r?\n---[ \t]*(\r?\n|\z)", RegexOptions.Singleline)]
    private static partial Regex FrontMatter();

    [GeneratedRegex(@"^\s*::include (?<path>\S+\.md)::\s*$")]
    private static partial Regex Include();

    [GeneratedRegex(@"^\s*(?<fence>`{3,}|~{3,})")]
    private static partial Regex Fence();

    /// <summary>
    /// Find the page for a sidebar link, including section index pages, e.g. /jobs/
    /// </summary>
    public static MarkdownFileInfo? GetByLink(this MarkdownPages pages, string link)
    {
        if (link.Contains("://"))
            return null;
        var slug = link.LeftPart('#').LeftPart('?').Trim('/');
        return pages.GetBySlug(slug) ?? pages.GetBySlug($"{slug}/index".TrimStart('/'));
    }

    public static string GetMarkdownPath(this MarkdownFileInfo doc) => $"/{doc.Slug}.md";

    /// <summary>
    /// The page's Markdown with its title and included fragments, without its front matter
    /// </summary>
    public static string GetMarkdown(this MarkdownPages pages, MarkdownIncludes includes, MarkdownFileInfo doc)
    {
        var body = Expand(pages, includes, doc.Content ?? "", depth:0).Trim();
        return body.StartsWith("# ")
            ? body + "\n"
            : $"# {doc.Title}\n\n{body}\n";
    }

    private static string Expand(MarkdownPages pages, MarkdownIncludes includes, string content, int depth)
    {
        var sb = new StringBuilder();
        string? openFence = null;
        foreach (var line in FrontMatter().Replace(content, "").ReplaceLineEndings("\n").Split('\n'))
        {
            var fence = Fence().Match(line).Groups["fence"].Value;
            if (openFence != null)
            {
                if (fence.StartsWith(openFence) && line.Trim() == fence)
                    openFence = null;
            }
            else if (fence.Length > 0)
            {
                openFence = fence;
            }
            else if (depth < 5 && Include().Match(line) is { Success: true } match 
                && GetInclude(pages, includes, match.Groups["path"].Value) is { } included)
            {
                sb.Append(Expand(pages, includes, included, depth + 1).Trim()).Append('\n');
                continue;
            }
            sb.Append(line).Append('\n');
        }
        return sb.ToString();
    }

    // Resolves the same paths as IncludeContainerInlineRenderer
    private static string? GetInclude(MarkdownPages pages, MarkdownIncludes includes, string path) => path[0] == '/'
        ? pages.GetBySlug(path.LastLeftPart('.'))?.Content
        : includes.Pages.FirstOrDefault(x => x.Path == "_includes/" + path)?.Content;

    /// <summary>
    /// Write each page to {slug}.md, section index pages are also written to {section}.md
    /// </summary>
    public static void WriteMarkdownFiles(this MarkdownPages pages, MarkdownIncludes includes, string distDir)
    {
        foreach (var slug in pages.GetAll().Select(x => x.Slug!))
        {
            var doc = pages.GetBySlug(slug)!;
            var markdown = pages.GetMarkdown(includes, doc);
            Write(doc.GetMarkdownPath());
            if (slug.EndsWith("/index") && pages.GetBySlug(slug.LastLeftPart('/')) == null)
                Write($"/{slug.LastLeftPart('/')}.md");

            void Write(string path)
            {
                var toPath = distDir.CombineWith(path);
                Directory.CreateDirectory(Path.GetDirectoryName(toPath)!);
                File.WriteAllText(toPath, markdown);
            }
        }
    }
}
