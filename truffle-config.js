const path = require("path");
var HDWalletProvider = require("truffle-hdwallet-provider");
data = process.env.DEPLOYER_PRIVATE_KEY
module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // to customize your Truffle configuration!
  contracts_build_directory: path.join(__dirname, "src/contracts"),
  networks: {
    develop: {
      host: '127.0.0.1',
      port: 8545,
      network_id: '*',
    },
    ropsten: {
      provider: function() {
        return new HDWalletProvider(data, "https://ropsten.infura.io/v3/" + process.env.INFURA_PROJECT_ID)
      },
      network_id: 3
    },
    kovan: {
      provider: function() {
        return new HDWalletProvider(data, "https://kovan.infura.io/v3/" + process.env.INFURA_PROJECT_ID)
      },
      network_id: 42
    },
    matic: {
      provider: function () {
        return new HDWalletProvider(
          process.env.MATIC_MNEMONIC,
          "https://testnet2.matic.network"
        );
      },
      network_id: 8995,
      gas: 8000000,
      gasPrice: 0
    }
  }
};
