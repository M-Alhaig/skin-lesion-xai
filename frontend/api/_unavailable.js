export function unavailable(res, code, message, status = 503) {
  res.setHeader('Cache-Control', 'no-store')
  res.status(status).json({ error: { code, message } })
}
export const DEMO_NOTE = 'This hosted demo is static: the ResNet-50 checkpoint and inference server run only in a local LesionCAM installation.'
