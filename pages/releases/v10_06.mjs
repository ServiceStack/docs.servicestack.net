import AudioPlayer from "../podcasts/AudioPlayer.mjs"

/**
 * Who is affected by each change in v10.6 and what they need to do.
 * <upgrade-checklist></upgrade-checklist>
 */
const UpgradeChecklist = {
    template: `
    <div class="not-prose my-8 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Change</th>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Affects you if</th>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-950">
          <tr v-for="row in rows" :key="row.href">
            <td class="px-4 py-3 align-top whitespace-nowrap">
              <a :href="row.href" class="font-medium text-indigo-600 dark:text-indigo-400 hover:underline">{{ row.name }}</a>
            </td>
            <td class="px-4 py-3 align-top text-gray-600 dark:text-gray-400">{{ row.affects }}</td>
            <td class="px-4 py-3 align-top">
              <span :class="['inline-block rounded-full px-2 py-0.5 mr-2 text-xs font-semibold whitespace-nowrap', badges[row.level]]">{{ labels[row.level] }}</span>
              <span class="text-gray-900 dark:text-gray-100">{{ row.action }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>`,
    setup() {
        const labels = { required: 'Required', review: 'Review', optional: 'Optional' }
        const badges = {
            required: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
            review: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
            optional: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
        }
        const rows = [
            { name: 'RabbitMQ output queues', href: '#rabbitmq-4.3-compatibility', level: 'required',
              affects: 'Your broker already has .outq queues created by earlier versions',
              action: 'Delete and recreate them, or set DurableTopicQueues = false' },
            { name: 'Background Jobs', href: '#background-jobs-enum-storage', level: 'required',
              affects: 'You set JsConfig.TreatEnumAsInteger = true with an existing jobs database',
              action: 'Run BackgroundJobSchema.MigrateEnumValues once' },
            { name: 'AI Chat', href: '#servicestack.ai.chat-file-serving-security', level: 'required',
              affects: 'You ran ServiceStack.AI.Chat with multiple users',
              action: 'Rotate provider API keys and subscriptions your users saved' },
            { name: 'OAuth sign-in', href: '#oauth-sign-in-security', level: 'review',
              affects: 'You use OAuth providers or sign in with an AccessToken',
              action: 'Send AccessToken sign-ins as a POST and review the behavior changes' },
            { name: 'Blazor Server', href: '#blazor-server-claims-based-auth', level: 'review',
              affects: 'You use AddBlazorServerIdentityApiClient or IdentityClientFactory',
              action: 'Check code relying on copied headers, cookies or remote IP' },
            { name: 'ServiceStack.Text', href: '#servicestack.text-runtime-type-whitelist', level: 'review',
              affects: 'You deserialize ISerializable types from __type metadata',
              action: 'Annotate them with [RuntimeSerializable]' },
            { name: 'Gateway Auth attributes', href: '#apply-auth-attributes-to-gateway-requests', level: 'optional',
              affects: 'You protect APIs called from Blazor Server components or other gateway entry points',
              action: 'Enable ApplyGatewayAuthAttributes' },
            { name: '.NET runtime', href: '#upgrading', level: 'required',
              affects: 'You deploy .NET 10 apps',
              action: 'Update servers to the 10.0.16 runtime and rebuild self-contained apps' },
        ]
        return { rows, labels, badges }
    }
}

/**
 * Cards for the security advisories fixed in v10.6.
 * <security-advisories></security-advisories>
 */
const SecurityAdvisories = {
    template: `
    <div class="not-prose my-8 grid gap-4 sm:grid-cols-3">
      <a v-for="item in items" :key="item.id" :href="item.href"
         class="group flex flex-col rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5 hover:border-indigo-400 dark:hover:border-indigo-600 hover:no-underline transition">
        <span class="font-mono text-xs font-semibold text-red-600 dark:text-red-400">{{ item.id }}</span>
        <span class="mt-2 font-semibold text-gray-900 dark:text-gray-100">{{ item.title }}</span>
        <span class="mt-1 text-sm text-gray-600 dark:text-gray-400">{{ item.package }}</span>
        <span class="mt-auto pt-4 text-xs text-gray-500 dark:text-gray-400">Reported by {{ item.reporter }}</span>
      </a>
    </div>`,
    setup() {
        const items = [
            { id: 'GHSA-99jx-gwp7-4j69', title: 'OAuth account takeover and login CSRF', package: 'ServiceStack',
              reporter: '@lengyelg', href: 'https://github.com/ServiceStack/ServiceStack/security/advisories/GHSA-99jx-gwp7-4j69' },
            { id: 'GHSA-mwr9-225g-74gm', title: 'Stored XSS in cached files', package: 'ServiceStack.AI.Chat',
              reporter: 'Zachariah Mithani (AploSec)', href: 'https://github.com/ServiceStack/ServiceStack/security/advisories/GHSA-mwr9-225g-74gm' },
            { id: 'GHSA-m228-3j37-cgf5', title: 'Path traversal in /~cache/ URLs', package: 'ServiceStack.AI.Chat',
              reporter: 'Zachariah Mithani (AploSec)', href: 'https://github.com/ServiceStack/ServiceStack/security/advisories/GHSA-m228-3j37-cgf5' },
        ]
        return { items }
    }
}

/**
 * The f= error codes a failed OAuth sign-in redirects with.
 * <oauth-failure-codes></oauth-failure-codes>
 */
const OauthFailureCodes = {
    template: `
    <div class="not-prose my-8 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Redirect</th>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">When</th>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">What users can do</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-950">
          <tr v-for="row in rows" :key="row.code">
            <td class="px-4 py-3 align-top whitespace-nowrap"><code class="text-indigo-600 dark:text-indigo-400">f={{ row.code }}</code></td>
            <td class="px-4 py-3 align-top text-gray-600 dark:text-gray-400">{{ row.when }}</td>
            <td class="px-4 py-3 align-top text-gray-900 dark:text-gray-100">{{ row.fix }}</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    setup() {
        const rows = [
            { code: 'InvalidState', when: 'The callback is missing the state stored when sign-in started, or it was already used. Also seen once for sign-ins in progress during the upgrade.',
              fix: 'Start the sign-in again' },
            { code: 'AccountAlreadyLinked', when: 'The OAuth identity is already linked to a different user. Previously it was moved to the current user, now it returns an error instead of an HTTP 500.',
              fix: 'Sign in to the account that owns the identity' },
            { code: 'EmailAlreadyExists', when: 'The provider didn’t verify the email (e.g. Facebook, Microsoft Graph, LinkedIn) and another account already uses it',
              fix: 'Sign in to the existing account first, then link the provider' },
            { code: 'UserNameAlreadyExists', when: 'A new OAuth identity’s provider username matches an existing account',
              fix: 'Sign in to the existing account first, then link the provider' },
        ]
        return { rows }
    }
}

/**
 * What to do with existing .outq queues when upgrading ServiceStack.RabbitMq.
 * <rabbit-outq-options></rabbit-outq-options>
 */
const RabbitOutqOptions = {
    template: `
    <div class="not-prose my-8 grid gap-4 md:grid-cols-3">
      <div v-for="opt in options" :key="opt.title" class="flex flex-col rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5">
        <span :class="['inline-flex self-start rounded-full px-2 py-0.5 text-xs font-semibold', opt.badgeClass]">{{ opt.badge }}</span>
        <h4 class="mt-3 font-semibold text-gray-900 dark:text-gray-100">{{ opt.title }}</h4>
        <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">{{ opt.when }}</p>
        <ol class="mt-3 space-y-1.5 text-sm text-gray-900 dark:text-gray-100 list-decimal list-inside">
          <li v-for="step in opt.steps" :key="step">{{ step }}</li>
        </ol>
      </div>
    </div>`,
    setup() {
        const options = [
            { badge: 'Recommended', badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
              title: 'Migrate to durable queues', when: 'You use output notifications',
              steps: ['Stop every app that declares the .outq queues', 'Drain or discard pending notifications', 'Delete only the affected .outq queues', 'Start the upgraded apps'] },
            { badge: 'Simplest', badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
              title: 'Disable output queues', when: 'Nothing consumes .outq notifications',
              steps: ['Set DisablePublishingToOutq = true', 'Set DisableTopicQueues = true', 'Delete the unused .outq queues when convenient'] },
            { badge: 'Temporary', badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
              title: 'Keep transient queues', when: 'You need to upgrade before you can coordinate a migration',
              steps: ['Set DurableTopicQueues = false on every server and standalone factory', 'On RabbitMQ 4.3+, also permit the deprecated transient_nonexcl_queues feature', 'Migrate before RabbitMQ removes the feature'] },
        ]
        return { options }
    }
}

/**
 * Comparison of the AI Chat CLI subscription providers.
 * <cli-providers></cli-providers>
 */
const CliProviders = {
    template: `
    <div class="not-prose my-8 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100"></th>
            <th v-for="p in providers" :key="p.id" class="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">{{ p.name }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-950">
          <tr v-for="f in fields" :key="f.key">
            <td class="px-4 py-3 align-top font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">{{ f.label }}</td>
            <td v-for="p in providers" :key="p.id" class="px-4 py-3 align-top text-gray-600 dark:text-gray-400">
              <code v-if="f.code" class="text-indigo-600 dark:text-indigo-400">{{ p[f.key] }}</code>
              <template v-else>{{ p[f.key] }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>`,
    setup() {
        const fields = [
            { key: 'id', label: 'Provider', code: true },
            { key: 'npm', label: 'npm', code: true },
            { key: 'cli', label: 'CLI in PATH', code: true },
            { key: 'subscription', label: 'Uses subscription' },
            { key: 'fallback', label: 'Without the CLI' },
            { key: 'attachments', label: 'Attachments' },
        ]
        const providers = [
            { id: 'google', name: 'Google', npm: '@ai-sdk/google-cli', cli: 'agy', subscription: 'Google Antigravity',
              fallback: 'Gemini API with GOOGLE_GENERATIVE_AI_API_KEY', attachments: 'Images, audio, PDFs and files' },
            { id: 'anthropic', name: 'Anthropic', npm: '@ai-sdk/anthropic-cli', cli: 'claude', subscription: 'Claude Code',
              fallback: 'Anthropic API with ANTHROPIC_API_KEY', attachments: 'Images, audio, PDFs and files' },
            { id: 'codex', name: 'Codex', npm: '@ai-sdk/codex-cli', cli: 'codex', subscription: 'ChatGPT / Codex',
              fallback: 'OpenAI API when an API key is configured', attachments: 'Images (audio and files are saved for Codex to read)' },
        ]
        return { fields, providers }
    }
}

export default {
    install(app) {
    },
    components: {
        AudioPlayer,
        UpgradeChecklist,
        SecurityAdvisories,
        OauthFailureCodes,
        RabbitOutqOptions,
        CliProviders,
    },
    setup() {
        return { }
    }
}
