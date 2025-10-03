'use client'
import { ethers } from 'ethers'
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js'

class Web3Service {
  constructor() {
    this.ethereum = null
    this.solana = null
    this.connection = new Connection('https://api.mainnet-beta.solana.com')
  }

  async connectEthereum() {
    if (typeof window !== 'undefined' && window.ethereum) {
      this.ethereum = new ethers.BrowserProvider(window.ethereum)
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      return await this.ethereum.getSigner()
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
    const balance = await this.ethereum.getBalance(address)
    return ethers.formatEther(balance)
  }

  async getSolanaBalance(address) {
    const publicKey = new PublicKey(address)
    const balance = await this.connection.getBalance(publicKey)
    return balance / LAMPORTS_PER_SOL
  }

  async sendEthereum(to, amount) {
    const signer = await this.connectEthereum()
    const tx = await signer.sendTransaction({
      to: to,
      value: ethers.parseEther(amount.toString())
    })
    return await tx.wait()
  }

  async sendSolana(to, amount) {
    if (!this.solana) await this.connectSolana()
    
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: this.solana.publicKey,
        toPubkey: new PublicKey(to),
        lamports: amount * LAMPORTS_PER_SOL
      })
    )

    const { blockhash } = await this.connection.getRecentBlockhash()
    transaction.recentBlockhash = blockhash
    transaction.feePayer = this.solana.publicKey

    const signed = await this.solana.signTransaction(transaction)
    const signature = await this.connection.sendRawTransaction(signed.serialize())
    
    return await this.connection.confirmTransaction(signature)
  }

  async sendERC20Token(tokenAddress, to, amount, decimals = 18) {
    const signer = await this.connectEthereum()
    
    const tokenABI = [
      "function transfer(address to, uint256 amount) returns (bool)",
      "function balanceOf(address owner) view returns (uint256)",
      "function decimals() view returns (uint8)"
    ]
    
    const contract = new ethers.Contract(tokenAddress, tokenABI, signer)
    const tx = await contract.transfer(to, ethers.parseUnits(amount.toString(), decimals))
    
    return await tx.wait()
  }

  async getTokenBalance(tokenAddress, userAddress, decimals = 18) {
    if (!this.ethereum) await this.connectEthereum()
    
    const tokenABI = ["function balanceOf(address owner) view returns (uint256)"]
    const contract = new ethers.Contract(tokenAddress, tokenABI, this.ethereum)
    const balance = await contract.balanceOf(userAddress)
    
    return ethers.formatUnits(balance, decimals)
  }
}

export default new Web3Service()