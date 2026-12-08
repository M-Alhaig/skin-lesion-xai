import { DEMO_NOTE, unavailable } from './_unavailable.js'
export default function handler(req, res) {
  unavailable(res, 'model_unavailable', DEMO_NOTE)
}
