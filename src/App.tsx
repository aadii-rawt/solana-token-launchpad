import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletDisconnectButton, WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import CreateToken from "./components/CreateToken";
import '@solana/wallet-adapter-react-ui/styles.css';
import Header from "./components/Header";
function App() {
  return (
    <div className="bg-black text-white w-full min-h-screen">
      <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
        <WalletProvider wallets={[]} autoConnect>
            <WalletModalProvider>
              <Header />
               
              {/* <TokenLaunchpad></TokenLaunchpad> */}
              <CreateToken />
            </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </div>
  )
}

export default App