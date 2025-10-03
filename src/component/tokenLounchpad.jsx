import { Keypair, SystemProgram, Transaction, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { TOKEN_2022_PROGRAM_ID, getMintLen, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, TYPE_SIZE, LENGTH_SIZE, ExtensionType, createMintToInstruction, getAssociatedTokenAddressSync, createAssociatedTokenAccountInstruction } from "@solana/spl-token"
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata';
import { useState } from 'react';
import './styles/TokenLaunchpad.css';


export function TokenLaunchpad() {
    const { connection } = useConnection();
    const wallet = useWallet();
    const [initialSupply, setInitialSupply] = useState('');

    async function createToken() {
        if (!initialSupply || isNaN(initialSupply) || Number(initialSupply) <= 0) {
            alert('Please enter a valid initial supply');
            return;
        }

        if (!wallet.connected) {
            alert('Please connect your wallet first');
            return;
        }

        try {
            const mintKeypair = Keypair.generate();
            
            const name = document.getElementById("name").value;
            const symbol = document.getElementById("symbol").value;
            const uri = document.getElementById("url").value;

            // Validate inputs
            if (!name || !symbol) {
                alert('Please fill in token name and symbol');
                return;
            }

            const metadata = {
                mint: mintKeypair.publicKey,
                name: name,
                symbol: symbol,
                uri: uri,
                additionalMetadata: [],
            };
            
            const supply = BigInt(Math.floor(Number(initialSupply) * Math.pow(10, 9)));

            const mintLen = getMintLen([ExtensionType.MetadataPointer]);
            const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;

            const lamports = await connection.getMinimumBalanceForRentExemption(mintLen + metadataLen);

            // Use sync version to avoid async issues
            const associatedToken = getAssociatedTokenAddressSync(
                mintKeypair.publicKey,
                wallet.publicKey,
                false,
                TOKEN_2022_PROGRAM_ID
            );

            const transaction = new Transaction().add(
                SystemProgram.createAccount({
                    fromPubkey: wallet.publicKey,
                    newAccountPubkey: mintKeypair.publicKey,
                    space: mintLen,
                    lamports,
                    programId: TOKEN_2022_PROGRAM_ID,
                }),
                createInitializeMetadataPointerInstruction(
                    mintKeypair.publicKey, 
                    wallet.publicKey, 
                    mintKeypair.publicKey, 
                    TOKEN_2022_PROGRAM_ID
                ),
                createInitializeMintInstruction(
                    mintKeypair.publicKey, 
                    9, 
                    wallet.publicKey, 
                    null, 
                    TOKEN_2022_PROGRAM_ID
                ),
                createInitializeInstruction({
                    programId: TOKEN_2022_PROGRAM_ID,
                    mint: mintKeypair.publicKey,
                    metadata: mintKeypair.publicKey,
                    name: metadata.name,
                    symbol: metadata.symbol,
                    uri: metadata.uri,
                    mintAuthority: wallet.publicKey,
                    updateAuthority: wallet.publicKey,
                }),
                createAssociatedTokenAccountInstruction(
                    wallet.publicKey,
                    associatedToken,
                    wallet.publicKey,
                    mintKeypair.publicKey,
                    TOKEN_2022_PROGRAM_ID
                ),
                createMintToInstruction(
                    mintKeypair.publicKey,
                    associatedToken,
                    wallet.publicKey,
                    supply,
                    [],
                    TOKEN_2022_PROGRAM_ID
                ),
            );
                
            transaction.feePayer = wallet.publicKey;
            const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash('finalized');
            transaction.recentBlockhash = blockhash;
            transaction.lastValidBlockHeight = lastValidBlockHeight;
            
            transaction.partialSign(mintKeypair);

            const signature = await wallet.sendTransaction(transaction, connection);
            
            console.log('Transaction sent:', signature);
            alert(`Transaction sent! Confirming...\n\nSignature: ${signature}`);
            
            await connection.confirmTransaction({
                signature,
                blockhash,
                lastValidBlockHeight
            }, 'confirmed');
            
            alert(`Token created successfully!\n\nMint Address: ${mintKeypair.publicKey.toString()}\n\nTransaction: ${signature}`);
            console.log('Token Mint Address:', mintKeypair.publicKey.toString());
            
            // Clear form
            document.getElementById("name").value = '';
            document.getElementById("symbol").value = '';
            document.getElementById("url").value = '';
            setInitialSupply('');
            
        } catch (error) {
            console.error('Full error details:', error);
            
            // Better error messages
            let errorMessage = 'Unknown error occurred';
            
            if (error.message) {
                errorMessage = error.message;
            }
            
            if (error.logs) {
                console.error('Transaction logs:', error.logs);
            }
            
            alert(`Error creating token: ${errorMessage}\n\nCheck console for details.`);
        }
    }

    return (
        <div className="container">
            <div className="card">
                <h1 className="title">Solana Token Launchpad</h1>
                
                <div className="input-group">
                    <label className="input-label">Token Name</label>
                    <input 
                        className="input-field" 
                        type="text" 
                        id="name"
                        placeholder="e.g. My Awesome Token"
                    />
                </div>
                
                <div className="input-group">
                    <label className="input-label">Token Symbol</label>
                    <input 
                        className="input-field" 
                        type="text" 
                        id="symbol"
                        placeholder="e.g. MAT"
                    />
                </div>
                
                <div className="input-group">
                    <label className="input-label">Token Image URL</label>
                    <input 
                        className="input-field" 
                        type="text" 
                        id="url"
                        placeholder="https://example.com/token.png"
                    />
                </div>
                
                <div className="input-group">
                    <label className="input-label">Initial Supply</label>
                    <input 
                        className="input-field" 
                        type="number" 
                        value={initialSupply}
                        onChange={(e) => setInitialSupply(e.target.value)}
                        placeholder="e.g. 1000000"
                        min="1"
                        step="1"
                    />
                </div>
                
                <button onClick={createToken} className="btn" disabled={!wallet.connected}>
                    {wallet.connected ? 'Create Token' : 'Connect Wallet First'}
                </button>
                
                {wallet.connected ? (
                    <p className="wallet-status">
                        Wallet Connected: {wallet.publicKey.toString().slice(0, 6)}...{wallet.publicKey.toString().slice(-4)}
                    </p>
                ) : (
                    <p className="wallet-status">Please connect your wallet to continue</p>
                )}
            </div>
        </div>
    )
}