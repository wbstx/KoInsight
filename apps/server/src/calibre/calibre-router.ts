import axios from 'axios';
import express from 'express';
import { url } from 'inspector/promises';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const url = 'http://192.168.50.176:8080/interface-data/books-init';
    const result = await axios.get(url, {
      params: {
        library_id: 'Calibre',
        search: '',                  // 搜索空字符串 = 获取所有书
        sort: 'timestamp.desc',
        _: Date.now(),
      },
    });

    console.log('========== Calibre All Books ==========');
    console.dir(result.data, { depth: null });
    console.log('========================================');
    
  } catch (err: any) {
    console.error('Calibre Debug Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

export { router as calibreRouter };