const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true}));
const clientRouters = require('./routes/clients');
const orderRouters = require('./routes/order');
app.use('/api/clients', clientRouters);
app.use('/api/orders', orderRouters);
app.get('/', (req, res) =>{
    res.json({
        message: 'API rodando!',
        timestamp: new Date().toISOString()
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log('Servidpr rodadndo em http://localhost:${PORT}');

});

module.exports - app;