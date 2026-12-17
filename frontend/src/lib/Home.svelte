<script>
    import { showPage } from "../stores/page";
</script>

<main>
<div id="home" class="page">
    <div class="hero">
        <div class="hero-content">
            <h1>Secure Temporary Email</h1>
            <p>
                Protect your privacy with disposable email addresses.
                Instant activation, complete anonymity.
            </p>
            <button
                class="btn btn-primary"
                style="font-size: 1.1rem; padding: 1rem 2rem;"
                on:click={() => showPage("register")}
            >
                Create Your ShadowMail Account
            </button>
            <button
                class="btn btn-secondary"
                style="font-size: 1.1rem; padding: 1rem 3rem; margin-top: 3%;"
                on:click={() => showPage("login")}
                >Sign in to account</button
            >

            <div class="features">
                <div class="feature">
                    <h3>Secure</h3>
                    <p>Protect yourself against spammers, hackers</p>
                </div>
                <div class="feature">
                <h3>Fast</h3>
                    <p>ShadowMail delivers great user experience</p>
                </div>
                <div class="feature">
                    <h3>Anonymous</h3>
                    <p>No personal data required</p>
                </div>
                <div class="feature">
                <h3>Multiple addresses</h3>
                    <p>
                        Have access to a maximum of 12 mails at all times with an
                        account
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>
</main>


<style>
    .hero {
        min-height: 640px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(180deg, #111720 0%, var(--bg-primary) 78%);
    }

    .hero-content {
        text-align: center;
        max-width: 780px;
        padding: 4rem 2rem;
    }

    .hero h1 {
        font-size: clamp(2.5rem, 6vw, 4rem);
        margin-bottom: 1rem;
        letter-spacing: -0.045em;
        line-height: 1.05;
    }

    .hero p {
        font-size: 1.1rem;
        color: var(--text-secondary);
        margin-bottom: 2rem;
        line-height: 1.7;
    }

    .features {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 230px));
        gap: 1rem;
        margin-top: 3.5rem;
        justify-content: center;
        max-width: 100%;
        margin-left: auto;
        margin-right: auto;
    }

    .feature {
        background: #141a23;
        padding: 1.35rem;
        border-radius: 10px;
        border: 1px solid var(--border);
        text-align: left;
        width: 100%;
    }

    .feature:hover {
        border-color: #475569;
    }

    .feature h3 { font-size: 1rem; margin-bottom: 0.45rem; }
    .feature p { font-size: 0.9rem; margin: 0; }

    @media (max-width: 520px) {
        .features { grid-template-columns: minmax(0, 320px); }
    }
</style>
