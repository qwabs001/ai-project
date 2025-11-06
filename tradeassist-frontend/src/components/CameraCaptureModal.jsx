import { useEffect, useRef, useState } from 'react'

function CameraCaptureModal({ isOpen, onClose, onCapture }) {
  const videoRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) {
      stopStream()
      return
    }

    let cancelled = false

    const startCamera = async () => {
      try {
        if (!navigator?.mediaDevices?.getUserMedia) {
          setError('Camera capture is not supported on this device or browser. Please upload an image instead.')
          return
        }

        const constraints = {
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        }

        const mediaStream = await navigator.mediaDevices.getUserMedia(constraints)
        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop())
          return
        }

        setStream(mediaStream)
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
          await videoRef.current.play()
        }
        setError('')
      } catch (err) {
        setError('Unable to access camera. Please allow camera permissions or upload a chart image instead.')
      }
    }

    startCamera()

    return () => {
      cancelled = true
      stopStream()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const handleCapture = () => {
    const video = videoRef.current
    if (!video) return

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/png')
    onCapture(dataUrl)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-950">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Capture Live Chart</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Align your chart within the frame and tap capture when you&apos;re ready.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="px-6 py-5">
          {error ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700 dark:border-amber-600/60 dark:bg-amber-900/30 dark:text-amber-200">
              {error}
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-black dark:border-slate-800">
              <video ref={videoRef} playsInline autoPlay className="aspect-video w-full object-contain" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Pro tip: tilt your phone sideways for a wider capture.
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCapture}
              disabled={Boolean(error)}
              className="flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500 dark:bg-sky-400 dark:text-slate-900 dark:hover:bg-sky-300"
            >
              Capture
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CameraCaptureModal
