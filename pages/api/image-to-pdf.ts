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

  const form = formidable({ multiples: true });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: 'Error parsing form data' });
    }

    try {
      const formData = new FormData();
      const fileArray = Array.isArray(files.files) ? files.files : [files.files];

      fileArray.forEach((file: any) => {
        if (file && file.filepath) {
          formData.append('files', fs.createReadStream(file.filepath), file.originalFilename || 'file');
        }
      });

      const response = await axios.post(`${BACKEND_URL}/api/image-to-pdf`, formData, {
        headers: formData.getHeaders(),
        responseType: 'arraybuffer',
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=converted.pdf');
      res.send(Buffer.from(response.data));
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'Error processing request' });
    }
  });
}
