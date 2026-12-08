import { DEMO_NOTE } from './_unavailable.js'
export default function handler(req, res) {
  res.status(200).json({ status: 'unavailable', error: { code: 'model_unavailable', message: DEMO_NOTE } })
}
