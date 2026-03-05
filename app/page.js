export default function Home() {
  const coinbaseUrl = "https://commerce.coinbase.com/checkout/ec30febd-2d26-4ed9-94cf-f9d0f9f1c8f5"
  const nowPayUrl = "https://nowpayments.io/payment/?iid=4780962761"

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Crypto Empire Tools</h1>
          <p>
            AI-powered trading toolkit built by a crypto listing agent turned AI empire builder.
            50 battle-tested prompts for DeFi, on-chain analysis, security & more.
          </p>
          <a href={coinbaseUrl} className="cta" target="_blank" rel="noopener">
            Get the Toolkit — $49 USDC
          </a>
          <a href={nowPayUrl} className="cta-secondary" target="_blank" rel="noopener">
            Pay with Any Crypto
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="stats">
            <div className="stat">
              <div className="number">50</div>
              <div className="label">AI Prompts</div>
            </div>
            <div className="stat">
              <div className="number">8</div>
              <div className="label">Categories</div>
            </div>
            <div className="stat">
              <div className="number">$49</div>
              <div className="label">One-Time Payment</div>
            </div>
            <div className="stat">
              <div className="number">∞</div>
              <div className="label">Yours Forever</div>
            </div>
          </div>
        </div>
      </section>

      {/* Product */}
      <section className="section" id="products">
        <div className="container">
          <h2>Products</h2>
          <div className="products">
            <div className="product-card">
              <span className="badge">🔥 FLAGSHIP</span>
              <h3>Ultimate Crypto AI Agent Prompt Pack v1.0</h3>
              <p>
                50 premium AI prompts across 8 categories. Copy, paste, profit.
                Works with ChatGPT, Claude, Gemini, and any LLM.
              </p>
              <div className="price">$49 USDC</div>
              <a href={coinbaseUrl} className="cta" target="_blank" rel="noopener" style={{fontSize: '1rem', padding: '12px 28px'}}>
                Buy with USDC / BTC / ETH
              </a>
              <br/><br/>
              <a href={nowPayUrl} className="cta-secondary" target="_blank" rel="noopener" style={{marginLeft: 0}}>
                Pay with 100+ Cryptos
              </a>
            </div>

            <div className="product-card" style={{opacity: 0.7}}>
              <span className="badge" style={{background: 'rgba(245,158,11,0.15)', color: '#f59e0b'}}>COMING SOON</span>
              <h3>DeFi Dashboard — Notion Template</h3>
              <p>
                Track yields, positions, IL calculations, and portfolio allocation
                across 10+ chains. Auto-updating Notion workspace.
              </p>
              <div className="price">$79 USDC</div>
              <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Launching soon — follow @theprincetoto</span>
            </div>

            <div className="product-card" style={{opacity: 0.7}}>
              <span className="badge" style={{background: 'rgba(245,158,11,0.15)', color: '#f59e0b'}}>COMING SOON</span>
              <h3>Polymarket AI Agent Config</h3>
              <p>
                Pre-configured AI agent setup for Polymarket prediction markets.
                Arbitrage finder, sentiment analyzer, and market maker strategies.
              </p>
              <div className="price">$49 USDC</div>
              <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Launching soon — follow @theprincetoto</span>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="section" style={{background: 'var(--bg2)'}}>
        <div className="container">
          <h2>What's Inside the Prompt Pack</h2>
          <div className="features">
            <div className="feature">
              <div className="icon">💰</div>
              <h3>DeFi Yield Analysis</h3>
              <p>8 prompts — Find real yield, avoid ponzi farms, optimize LP positions</p>
            </div>
            <div className="feature">
              <div className="icon">🔍</div>
              <h3>On-Chain Intelligence</h3>
              <p>7 prompts — Whale tracking, smart money flows, token analytics</p>
            </div>
            <div className="feature">
              <div className="icon">🔒</div>
              <h3>Security Audits</h3>
              <p>6 prompts — Rug pull detection, contract analysis, wallet safety</p>
            </div>
            <div className="feature">
              <div className="icon">🎯</div>
              <h3>Polymarket Strategy</h3>
              <p>6 prompts — Arbitrage, odds analysis, market making</p>
            </div>
            <div className="feature">
              <div className="icon">📊</div>
              <h3>Tax Optimization</h3>
              <p>5 prompts — Loss harvesting, reporting, jurisdiction analysis</p>
            </div>
            <div className="feature">
              <div className="icon">🎨</div>
              <h3>NFT Valuation</h3>
              <p>6 prompts — Rarity scoring, market timing, collection analysis</p>
            </div>
            <div className="feature">
              <div className="icon">📈</div>
              <h3>Sentiment Analysis</h3>
              <p>6 prompts — CT sentiment, fear/greed parsing, narrative detection</p>
            </div>
            <div className="feature">
              <div className="icon">🏦</div>
              <h3>Portfolio Management</h3>
              <p>6 prompts — Rebalancing, risk assessment, allocation strategy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{textAlign: 'center'}}>
        <div className="container">
          <h2>Stop Paying Monthly. Own Your Edge.</h2>
          <p style={{color: 'var(--text2)', maxWidth: 500, margin: '0 auto 32px', fontSize: '1.1rem'}}>
            One-time payment. No subscriptions. No KYC. Just 50 AI prompts that generate alpha.
          </p>
          <a href={coinbaseUrl} className="cta" target="_blank" rel="noopener">
            Get the Toolkit — $49 USDC
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>
            Built by <a href="https://x.com/theprincetoto" target="_blank" rel="noopener">@theprincetoto</a> — 
            a crypto listing agent turned AI empire builder.
          </p>
          <p style={{marginTop: 8}}>Payments powered by Coinbase Commerce & NOWPayments</p>
        </div>
      </footer>
    </>
  )
}
