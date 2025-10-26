const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createExpense, getExpenses, getExpense, updateExpense, deleteExpense
} = require('../controllers/expenseController');

router.use(auth);
router.post('/', createExpense);
router.get('/', getExpenses);
router.get('/:id', getExpense);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;