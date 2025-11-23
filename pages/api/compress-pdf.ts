import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import formidable from 'formidable';
import FormData from 'form-data';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

const BACKEND_URL = 'http://habib-pdf-api.bqf5a5b6h7a2ghev.germanywestcentral.azurecontainer.io';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: 'Error parsing form data' });
    }

    try {
      const formData = new FormData();
      const file: any = Array.isArray(files.file) ? files.file[0] : files.file;

      if (file && file.filepath) {
        formData.append('file', fs.createReadStream(file.filepath), file.originalFilename || 'file.pdf');
      }

      const queryParams = new URLSearchParams();
      if (req.query.dpi) queryParams.append('dpi', req.query.dpi as string);
      if (req.query.image_quality) queryParams.append('image_quality', req.query.image_quality as string);
      if (req.query.color_mode) queryParams.append('color_mode', req.query.color_mode as string);

      const url = `${BACKEND_URL}/api/compress-pdf${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

      const response = await axios.post(url, formData, {
        headers: formData.getHeaders(),
        responseType: 'arraybuffer',
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=compressed.pdf');
      res.send(Buffer.from(response.data));
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'Error processing request' });
    }
  });
}
