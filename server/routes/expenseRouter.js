import { Router } from "express"
import multer from "multer";
// import path from "path"
import { AllExpense, expenseDelete, expenseManul, expenseScan, expenseUpdate } from "../controllers/expenseController.js"
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router()

const storage = multer.memoryStorage()
// ({
//     destination: (req, file, cb) => {
//         cb(null, 'uploads/')
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + path.extname(file.originalname));
//     }
// })

const upload = multer({ storage: storage })

router.post('/expense', authMiddleware, expenseManul);
router.get('/getAll', authMiddleware, AllExpense);
router.put('/update/:id', authMiddleware, expenseUpdate);
router.delete('/delete/:id', authMiddleware, expenseDelete);

router.post('/scan', authMiddleware, upload.single('receiptImage'), expenseScan)

export default router;