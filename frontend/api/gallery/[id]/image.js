import { unavailable } from '../../_unavailable.js'
export default function handler(req, res) {
  unavailable(res, 'gallery_unavailable', 'The research gallery is unavailable in this hosted demo.')
}
