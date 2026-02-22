import { WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import React from 'react'

const Header = () => {
    return (
        <div className='flex px-5 py-3 items-center justify-between'>
            <div>
                <h1 className='text-xl font-medium'>Solana Token Launchpad</h1>
            </div>
            <div className='flex items-center gap-3 '>
                <WalletMultiButton />
                <WalletDisconnectButton />
            </div>
        </div>
    )
}

export default Header