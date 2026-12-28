# Empty Project Templates

## Create Empty .NET 10 Web Apps

If you don't have the [x dotnet tool](/dotnet-new) installed, the quickest way to create a ServiceStack App is to download your preferred template from:

<div class="not-prose">
<h3 class="m-0 py-8 text-4xl text-center text-blue-600"><a href="https://servicestack.net/start">servicestack.net/start</a></h3>
</div>

### Empty Projects

There are a few different ways you can create empty ServiceStack projects ordered by their level of emptiness.

To write a minimal .NET 10 Web App to your current directory, [mix](/mix-tool) in the **[init](https://gist.github.com/gistlyn/8026c4c2a7202b99885539109145e12b)** gist files to your current directory:

:::sh
npx add-in init
:::

To create an empty Single Project Template solution use the [empty](https://github.com/NetCoreTemplates/empty) template:

:::sh
npx create-net  empty ProjectName
:::

To create an empty 4 Project solution that adopts ServiceStack's [recommended project structure](/physical-project-structure), use the [web](https://github.com/NetCoreTemplates/web) template:

:::sh
npx create-net  web ProjectName
:::

:::info
You can omit the **ProjectName** in all above examples to use the **Directory** Name as the Project Name
:::

### Empty F# Template

Like C# **init** there's also **[init-fsharp](https://gist.github.com/gistlyn/3008acbe218fbcfb8278853825cc7ea3)** gist to create an empty F# Web App:

:::sh
npx add-in init-fsharp
:::

### Empty VB .NET Template

And **[init-vb](https://gist.github.com/gistlyn/6e0677825059822fbaffec123403bf38)** to create an empty VB .NET Web App:

:::sh
npx add-in init-vb
:::

## Empty ASP .NET Core and .NET Framework Templates

The templates below follow our recommended [physical project layout](/physical-project-structure) where **web** is our recommended empty starting project for Web Apps whilst **selfhost** is an empty project with the minimum dependencies.

<table class="table">
<tr>
    <th>.NET 10.0</th>
    <th>.NET Framework</th>
    <th>Empty Project Templates</th>
</tr>
<tr>
    <td><a href="https://github.com/NetCoreTemplates/web">web</a></td>
    <td><a href="https://github.com/NetFrameworkTemplates/web-netfx">web-netfx</a></td>
    <td align="center">
        <h3>Empty Web Template</h3>
        <a href="http://web.web-templates.io"><img src="https://raw.githubusercontent.com/ServiceStack/Assets/master/csharp-templates/web.png" width="500" /></a>
        <p><a href="http://web.web-templates.io">web.web-templates.io</a></p>
    </td>
</tr>
</table>


### Windows Service Template

You can use [winservice-netfx](https://github.com/NetFrameworkTemplates/winservice-netfx) to create a Windows Service but as this requires Visual Studio it's faster to continue creating new Windows Service projects within VS.NET using the **ServiceStack Windows Service Empty** Project Template.
