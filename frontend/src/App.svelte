<script>
  import { page, user, sessionChecked, checkSession, go } from "./stores/page.js";
  import Header from "./lib/Header.svelte";
  import SiteFooter from "./lib/SiteFooter.svelte";
  import Toasts from "./lib/Toasts.svelte";
  import Home from "./lib/Home.svelte";
  import Login from "./lib/Login.svelte";
  import Register from "./lib/Register.svelte";
  import Account from "./lib/Account.svelte";
  import Features from "./lib/Footer/Product/Features.svelte";
  import Security from "./lib/Footer/Product/Security.svelte";
  import Faq from "./lib/Footer/Product/Faq.svelte";
  import About from "./lib/Footer/Company/About.svelte";
  import Contact from "./lib/Footer/Company/Contact.svelte";
  import PrivacyPolicy from "./lib/Footer/Legal/PrivacyPolicy.svelte";
  import Tos from "./lib/Footer/Legal/Tos.svelte";
  import Gdpr from "./lib/Footer/Legal/Gdpr.svelte";

  const views = {
    home: Home,
    login: Login,
    register: Register,
    account: Account,
    features: Features,
    security: Security,
    faq: Faq,
    about: About,
    contact: Contact,
    privacypolicy: PrivacyPolicy,
    tos: Tos,
    gdpr: Gdpr,
  };

  checkSession();

  $effect(() => {
    if (!$sessionChecked) return;
    if ($page === "account" && !$user) go("login");
    if ((($page === "login" || $page === "register") && $user)) go("account");
  });

  const View = $derived(views[$page] ?? Home);
  const isApp = $derived($page === "account");
  const titles = {
    home: "ShadowMail",
    login: "Sign in · ShadowMail",
    register: "Create account · ShadowMail",
    account: "Inbox · ShadowMail",
    features: "Features · ShadowMail",
    security: "Security · ShadowMail",
    faq: "FAQ · ShadowMail",
    about: "About · ShadowMail",
    contact: "Contact · ShadowMail",
    privacypolicy: "Privacy policy · ShadowMail",
    tos: "Terms of service · ShadowMail",
    gdpr: "GDPR · ShadowMail",
  };
</script>

<svelte:head>
  <title>{titles[$page] ?? "ShadowMail"}</title>
</svelte:head>

<Header />

<main class:app={isApp}>
  {#if isApp && (!$sessionChecked || !$user)}
    <div class="loading" aria-busy="true"></div>
  {:else}
    <View />
  {/if}
</main>

{#if !isApp}
  <SiteFooter />
{/if}

<Toasts />

<style>
  main {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  main.app {
    height: calc(100dvh - var(--header-h));
    overflow: hidden;
  }

  .loading {
    flex: 1;
  }
</style>
