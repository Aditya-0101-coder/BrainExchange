const mongoose = require('mongoose')

const url = 'mongodb+srv://joelsmith112005:AHsZxIbkRtOS4SX9@cluster0.skbhd.mongodb.net/?retryWrites=true&w=majority&tls=true&tlsAllowInvalidCertificates=true&appName=Cluster0';

module.exports.connect = () => {
     mongoose.connect(url,
        {
      //   useNewUrlParser: true,
      //   useUnifiedTopology: true,
      ssl: true,
        tls: true,
        tlsAllowInvalidCertificates: true,
        }
     ).then(()=>{
        console.log('MongoDB connected successfully')
    }).catch((error) => console.log("Error: ", error))
}

// mongodb+srv://joelsmith112005:AHsZxIbkRtOS4SX9@cluster0.skbhd.mongodb.net/?retryWrites=true&w=majority&tls=true&tlsAllowInvalidCertificates=true&appName=Cluster0