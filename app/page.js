export default function Home() {
  const coinbaseUrl = "https://commerce.coinbase.com/checkout/ec30febd-2d26-4ed9-94cf-f9d0f9f1c8f5"
  const nowPayUrl = "https://nowpayments.io/payment/?iid=4780962761"
  const telegramBot = "https://t.me/CryptoEmpireAlert_bot"

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <span className="section-badge">🤖 AUTONOMOUS CRYPTO AGENTS</span>
          <h1>Crypto Empire Agents</h1>
          <p>
            AI trading agents that find alpha, detect rugs, and execute trades on Solana & CEXes — 24/7.
            Built for degens who want an edge.
          </p>
          <div className="urgency-banner">
            🟢 LIVE NOW: Smart Money Signals + Prediction Market Brain Agent — powered by Jupiter on Solana 24/7
          </div>
          <div className="hero-buttons">
            <a href={telegramBot} className="cta" target="_blank" rel="noopener">
              Join Signal Bot — Free →
            </a>
            <a href="#agents" className="cta-secondary">
              See All Agents
            </a>
          </div>
          <p style={{color: 'var(--text2)', fontSize: '0.85rem', marginTop: 12}}>
            No KYC · Pay with crypto · Cancel anytime
          </p>
        </div>
      </section>

      {/* Agent 1: LIVE — Smart Money Signals */}
      <section className="section" id="signals" style={{background: 'var(--bg2)'}}>
        <div className="container">
          <div className="agent-card live" style={{maxWidth: 700, margin: '0 auto'}}>
            <span className="agent-status live">🟢 LIVE</span>
            <div className="agent-icon">🐋</div>
            <h3>Smart Money Signal Bot</h3>
            <p>
              Tracks 50+ profitable Solana wallets across Jupiter, Raydium & Orca every 15 minutes.
              When multiple whale wallets converge on the same token — you get an instant Telegram alert.
            </p>
            <div className="agent-stats">
              <span>50+ wallets</span>
              <span>Every 15 min</span>
              <span>3 DEXes</span>
              <span>Convergence detection</span>
            </div>
            <h4 style={{marginTop: 20, marginBottom: 12}}>How it works</h4>
            <div className="steps" style={{justifyContent: 'flex-start'}}>
              <div className="step">
                <div className="step-num">1</div>
                <div className="step-text">
                  <strong>Join the bot</strong>
                  <p>Open @CryptoEmpireAlert_bot on Telegram</p>
                </div>
              </div>
              <div className="step">
                <div className="step-num">2</div>
                <div className="step-text">
                  <strong>Get alerts</strong>
                  <p>Free: 3/day. Pro: unlimited + instant</p>
                </div>
              </div>
              <div className="step">
                <div className="step-num">3</div>
                <div className="step-text">
                  <strong>Act on signals</strong>
                  <p>Check DexScreener, decide, trade</p>
                </div>
              </div>
            </div>
            <div style={{marginTop: 24}}>
              <a href={telegramBot} className="cta-small" target="_blank" rel="noopener">
                Start Free →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Agents */}
      <section className="section" id="agents">
        <div className="container">
          <h2>Coming Next</h2>
          <p className="section-desc">
            Each agent runs autonomously on our servers. You control via Telegram.
            We're building the hardest-to-copy strategies in crypto.
          </p>

          <div className="agent-grid">
            {/* Pump.fun Agent */}
            <div className="agent-card coming" style={{borderColor: 'var(--gold)'}}>
              <span className="agent-status coming">🔜 IN DEVELOPMENT</span>
              <div className="agent-icon">🎯</div>
              <h3>Pump.fun Trading Agent</h3>
              <p>
                Autonomous agent that scans every new pump.fun token launch, scores it using 
                5 proprietary signals, and executes trades in seconds. Buys the rare winners, 
                skips the 99% rugs.
              </p>
              <div className="agent-stats">
                <span>5-signal scoring</span>
                <span>Auto buy/sell</span>
                <span>Anti-rug filter</span>
                <span>MEV protected</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--gold)', marginTop: 8}}>
                ⚡ Scanner already running — scoring real tokens. Execution engine in testing.
              </p>
              <a href={telegramBot} className="cta-small secondary" target="_blank" rel="noopener">
                Join Waitlist →
              </a>
            </div>

            {/* CEX Trading Agent */}
            <div className="agent-card coming">
              <span className="agent-status coming">🔜 MONTH 2</span>
              <div className="agent-icon">📊</div>
              <h3>CEX Trading Agent</h3>
              <p>
                Trading agent for Binance, OKX, Bybit and more.
                Different strategies for different market conditions — grid trading, 
                funding rate arbitrage, liquidation cascade hunting.
              </p>
              <div className="agent-stats">
                <span>7 exchanges</span>
                <span>Multi-strategy</span>
                <span>Spot + Futures</span>
              </div>
              <a href={telegramBot} className="cta-small secondary" target="_blank" rel="noopener">
                Join Waitlist →
              </a>
            </div>

            {/* Polymarket on Jupiter Agent — LIVE */}
            <div className="agent-card live" style={{borderColor: 'var(--green)'}}>
              <span className="agent-status live">🟢 LIVE</span>
              <div className="agent-icon">🧠</div>
              <h3>Prediction Market Brain Agent</h3>
              <p>
                Autonomous prediction market trader powered by Jupiter on Solana.
                Scans 10+ news feeds every 30 seconds, matches breaking news to 200+ live Polymarket events,
                calculates probability edges, and trades before the crowd prices it in.
                All trades execute on-chain via Jupiter — fast, cheap, fully verifiable.
              </p>
              <div className="agent-stats">
                <span>🧠 AI Brain</span>
                <span>⚡ Jupiter + Solana</span>
                <span>200+ markets</span>
                <span>Edge detection</span>
              </div>
              <h4 style={{marginTop: 20, marginBottom: 12}}>How the Brain works</h4>
              <div className="steps" style={{justifyContent: 'flex-start'}}>
                <div className="step">
                  <div className="step-num">1</div>
                  <div className="step-text">
                    <strong>News scanning</strong>
                    <p>Reads Google News, Reuters, CoinDesk, CoinTelegraph every 30s</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-num">2</div>
                  <div className="step-text">
                    <strong>Market matching</strong>
                    <p>NLP extracts entities + sentiment, matches to Polymarket events on Jupiter</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-num">3</div>
                  <div className="step-text">
                    <strong>Edge calculation</strong>
                    <p>Estimates fair probability vs market price — trades only with 8%+ edge</p>
                  </div>
                </div>
              </div>
              <div className="agent-stats" style={{marginTop: 12}}>
                <span>7 strategies</span>
                <span>Spread protection</span>
                <span>News catalyst</span>
                <span>Volume spikes</span>
                <span>Resolution plays</span>
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--green)', marginTop: 8}}>
                ⚡ Brain is LIVE — autonomously trading prediction markets on Jupiter 24/7
              </p>
              <a href={telegramBot} className="cta-small" target="_blank" rel="noopener">
                Get Signals →
              </a>
            </div>

            {/* DeFi Agent */}
            <div className="agent-card coming">
              <span className="agent-status coming">🔜 MONTH 3</span>
              <div className="agent-icon">💰</div>
              <h3>DeFi Yield Agent</h3>
              <p>
                Auto-farms the best yields across Solana DeFi. Moves funds to optimal positions,
                avoids scam protocols, manages impermanent loss.
              </p>
              <div className="agent-stats">
                <span>Yield optimization</span>
                <span>Risk scoring</span>
                <span>Auto-compound</span>
              </div>
              <a href={telegramBot} className="cta-small secondary" target="_blank" rel="noopener">
                Join Waitlist →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" id="pricing" style={{background: 'var(--bg2)'}}>
        <div className="container">
          <h2>Pricing</h2>
          <p className="section-desc">
            Start free with signal alerts. Upgrade for trading agents.
          </p>

          <div className="pricing">
            <div className="price-card">
              <div className="price-tier">SIGNALS</div>
              <div className="price-amount">$0</div>
              <div className="price-period">free forever</div>
              <ul>
                <li>✅ Smart Money Signal Bot</li>
                <li>✅ 3 alerts per day</li>
                <li>✅ Convergence signals</li>
                <li>⏱ 5 min delay</li>
              </ul>
              <a href={telegramBot} className="cta" target="_blank" rel="noopener"
                 style={{fontSize: '0.95rem', padding: '12px 28px'}}>
                Start Free →
              </a>
            </div>

            <div className="price-card featured">
              <span className="badge">⚡ PRO SIGNALS</span>
              <div className="price-tier">PRO</div>
              <div className="price-amount">$49<span>/mo</span></div>
              <div className="price-period">paid in crypto</div>
              <ul>
                <li>✅ Unlimited signal alerts</li>
                <li>✅ Real-time (instant)</li>
                <li>✅ All signal bots included</li>
                <li>✅ Token metadata + links</li>
                <li>✅ Signal strength scoring</li>
              </ul>
              <a href={coinbaseUrl} className="cta" target="_blank" rel="noopener"
                 style={{fontSize: '0.95rem', padding: '12px 28px'}}>
                Go Pro — $49/mo
              </a>
              <br/><br/>
              <a href={nowPayUrl} className="cta-secondary" target="_blank" rel="noopener"
                 style={{marginLeft: 0, fontSize: '0.85rem'}}>
                100+ Cryptos
              </a>
            </div>

            <div className="price-card">
              <span className="badge" style={{background: 'rgba(245,158,11,0.15)', color: '#f59e0b'}}>🐋 TRADING</span>
              <div className="price-tier">TRADER</div>
              <div className="price-amount">$149<span>/mo</span></div>
              <div className="price-period">paid in crypto</div>
              <ul>
                <li>✅ Everything in Pro</li>
                <li>✅ Pump.fun trading agent</li>
                <li>✅ CEX trading agent</li>
                <li>✅ Auto buy/sell execution</li>
                <li>✅ Priority support</li>
                <li>✅ Custom risk settings</li>
              </ul>
              <a href={coinbaseUrl} className="cta" target="_blank" rel="noopener"
                 style={{fontSize: '0.95rem', padding: '12px 28px'}}>
                Go Trader — $149/mo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What traders say */}
      <section className="section">
        <div className="container">
          <h2>What Traders Say</h2>
          <div className="testimonials">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="quote">"Got a convergence signal — 3 whale wallets buying the same token. Aped in, 4x in 6 hours. This pays for itself in one trade."</p>
              <div className="author">— Solana Degen</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="quote">"I was manually checking Solscan for whale moves. Now an AI does it 24/7 and pings me on Telegram. No brainer."</p>
              <div className="author">— CT Native</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="quote">"Finally someone building real trading agents, not another copy-paste grid bot. The pump.fun scorer is insane."</p>
              <div className="author">— DeFi Trader</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{textAlign: 'center', background: 'var(--bg2)'}}>
        <div className="container">
          <h2>Your Edge Starts Now</h2>
          <p style={{color: 'var(--text2)', maxWidth: 500, margin: '0 auto 24px', fontSize: '1.1rem'}}>
            50+ tracked wallets. Real-time signals. Autonomous trading agents.
            Free to start. No KYC.
          </p>
          <a href={telegramBot} className="cta cta-large" target="_blank" rel="noopener">
            Join @CryptoEmpireAlert_bot — Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>
            Built by <a href="https://x.com/theprincetoto" target="_blank" rel="noopener">@theprincetoto</a> —
            crypto listing agent & AI builder
          </p>
          <div className="footer-links">
            <a href="https://x.com/theprincetoto" target="_blank" rel="noopener">𝕏 Twitter</a>
            <span className="divider">·</span>
            <a href={telegramBot} target="_blank" rel="noopener">Telegram Bot</a>
            <span className="divider">·</span>
            <a href="https://solcex.cc" target="_blank" rel="noopener">SolCex Exchange</a>
          </div>
          <p style={{marginTop: 8, fontSize: '0.75rem'}}>Payments via Coinbase Commerce & NOWPayments</p>
        </div>
      </footer>
    </>
  )
}
