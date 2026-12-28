var builder = WebApplication.CreateBuilder(args);
var services = builder.Services;

// Add services to the container.
var mvcBuilder = builder.Services.AddRazorPages();
if (builder.Environment.IsDevelopment())
{
    mvcBuilder.AddRazorRuntimeCompilation();
}

services.AddServiceStack(typeof(MyServices).Assembly, options => {
    var metadata = options.Plugins.OfType<MetadataFeature>().First();
    metadata.DisableApiSchema = true;
    metadata.DisableAutoQuerySchema = true;
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapRazorPages();

// Prerendered to static files in Production
app.MapGet("/{**path:regex(\\.md$)}", (string path, MarkdownPages pages, MarkdownIncludes includes) =>
    pages.GetByLink(path.LastLeftPart('.')) is { } doc
        ? Results.Text(pages.GetMarkdown(includes, doc), "text/markdown")
        : Results.NotFound()).WithOrder(-1);

app.UseStatusCodePagesWithReExecute("/Error", "?status={0}");

app.UseServiceStack(new AppHost(), options => {
    options.MapEndpoints();
});

app.Run();