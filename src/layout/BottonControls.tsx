import ZoomControls from "./ZoomControls"
import HistoryControls from "./HistoryControls"

export default function BottomControls() {
  return (
    <div className="fixed bottom-6 right-6 flex items-center gap-4">
      <ZoomControls />
      <HistoryControls />
    </div>
  )
}