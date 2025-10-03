const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGODB_URI = 'mongodb://localhost:27017/pawsome-treats'; // Change as needed
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
	.then(() => console.log('MongoDB connected'))
	.catch((err) => console.error('MongoDB connection error:', err));

// Order Schema
const orderSchema = new mongoose.Schema({
	name: String,
	contact: String,
	orderNotes: String,
	items: Array,
	total: Number,
	date: String,
});
const Order = mongoose.model('Order', orderSchema);

// Root route for health check
app.get('/', (req, res) => {
	res.send('Pawsome Treats backend is running!');
});

// API endpoint to receive orders
app.post('/api/orders', async (req, res) => {
	try {
		const order = new Order(req.body);
		await order.save();
		res.status(201).json({ message: 'Order saved successfully' });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: 'Failed to save order' });
	}
});

// API endpoint to get all orders
app.get('/api/orders', async (req, res) => {
	try {
		const orders = await Order.find().sort({ date: -1 });
		res.json(orders);
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: 'Failed to fetch orders' });
	}
});

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
