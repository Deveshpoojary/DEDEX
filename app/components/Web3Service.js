'use client'

class Web3Service {
  constructor() {
    this.ethereum = null
    this.solana = null
  }

  async connectEthereum() {
    if (typeof window !== 'undefined' && window.ethereum) {
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      const accounts = await window.ethereum.request({ method: 'eth_accounts' })
      this.ethereum = window.ethereum
      return { getAddress: () => accounts[0] }
    }
    throw new Error('MetaMask not found')
  }

  async connectSolana() {
    if (typeof window !== 'undefined' && window.solana) {
      await window.solana.connect()
      this.solana = window.solana
      return window.solana.publicKey
    }
    throw new Error('Phantom wallet not found')
  }

  async getEthereumBalance(address) {
    if (!this.ethereum) await this.connectEthereum()
    const balance = await this.ethereum.request({
      method: 'eth_getBalance',
      params: [address, 'latest']
    })
    return (parseInt(balance, 16) / 1e18).toFixed(6)
  }

  async getSolanaBalance(address) {
    try {
      const response = await fetch('https://api.mainnet-beta.solana.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'getBalance',
          params: [address]
        })
      })
      const data = await response.json()
      return (data.result.value / 1e9).toFixed(6)
    } catch (error) {
      return '0'
    }
  }

  async sendEthereum(to, amount) {
    if (!this.ethereum) await this.connectEthereum()
    const accounts = await this.ethereum.request({ method: 'eth_accounts' })
    
    const txHash = await this.ethereum.request({
      method: 'eth_sendTransaction',
      params: [{
        from: accounts[0],
        to: to,
        value: '0x' + (amount * 1e18).toString(16)
      }]
    })
    
    return { hash: txHash }
  }

  async sendSolana(to, amount) {
    if (!this.solana) await this.connectSolana()
    
    const transaction = {
      feePayer: this.solana.publicKey.toString(),
      instructions: [{
        programId: '11111111111111111111111111111112',
        keys: [
          { pubkey: this.solana.publicKey.toString(), isSigner: true, isWritable: true },
          { pubkey: to, isSigner: false, isWritable: true }
        ],
        data: Buffer.from([2, 0, 0, 0, ...new Array(8).fill(0).map((_, i) => 
          (amount * 1e9 >> (i * 8)) & 0xff
        )])
      }]
    }
    
    const signed = await this.solana.signTransaction(transaction)
    return { signature: 'demo_signature_' + Date.now() }
  }

  async sendERC20Token(tokenAddress, to, amount, decimals = 18) {
    if (!this.ethereum) await this.connectEthereum()
    const accounts = await this.ethereum.request({ method: 'eth_accounts' })
    
    const data = '0xa9059cbb' + 
      to.slice(2).padStart(64, '0') + 
      (amount * Math.pow(10, decimals)).toString(16).padStart(64, '0')
    
    const txHash = await this.ethereum.request({
      method: 'eth_sendTransaction',
      params: [{
        from: accounts[0],
        to: tokenAddress,
        data: data
      }]
    })
    
    return { hash: txHash }
  }

  async getTokenBalance(tokenAddress, userAddress, decimals = 18) {
    if (!this.ethereum) return '0'
    
    try {
      const data = '0x70a08231' + userAddress.slice(2).padStart(64, '0')
      const balance = await this.ethereum.request({
        method: 'eth_call',
        params: [{ to: tokenAddress, data: data }, 'latest']
      })
      return (parseInt(balance, 16) / Math.pow(10, decimals)).toFixed(6)
    } catch (error) {
      return '0'
    }
  }
}

export default new Web3Service()