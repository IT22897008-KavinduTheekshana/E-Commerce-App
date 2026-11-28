const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dns = require('node:dns');



dns.setServers(['8.8.8.8', '8.8.4.4']);


// Connect to MongoDB
mongoose.connect('mongodb+srv://Kavindu:Kavindu0928@cluster0.hochhcx.mongodb.net/'
).then(() => console.log('MongoDB connected')).catch(err => console.log(err))


const app = express()
const PORT = process.env.PORT || 5000


app.use(cors(
    {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowHeaders: ['Content-Type',
                      'Authorization',
                      'cache-control',
                      'Expires',
                    'pragma',
              ],
              credentials: true
    }
));

app.use(cookieParser());
app.use(express.json());


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});