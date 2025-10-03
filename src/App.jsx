import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import "@solana/wallet-adapter-react-ui/styles.css";
import { TokenLaunchpad } from './component/tokenLounchpad';
import { useMemo } from 'react';

function App() {
    const pageStyle = {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: "'Poppins', sans-serif",
        padding: '20px',
    };

    const walletButtonsContainer = {
        display: 'flex',
        gap: '15px',
        marginBottom: '30px',
    };

    return (
        <div style={pageStyle}>
            <div style={walletButtonsContainer}>
                <WalletMultiButton />
                <WalletDisconnectButton />
            </div>
            <TokenLaunchpad />
        </div>
    );
}

export default function WrappedApp() {
    const endpoint = useMemo(() => 'https://api.devnet.solana.com', []);
    const wallets = useMemo(() => [], []);

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    <App />
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
}