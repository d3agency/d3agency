import AppKit

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath).appendingPathComponent("public")
func color(_ hex: UInt32) -> NSColor { NSColor(srgbRed: CGFloat((hex >> 16) & 255)/255, green: CGFloat((hex >> 8) & 255)/255, blue: CGFloat(hex & 255)/255, alpha: 1) }
let blue = color(0x616882)
func render(_ size: NSSize, to file: URL, drawing: (CGFloat) -> Void) throws {
    let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size.width), pixelsHigh: Int(size.height), bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
    drawing(size.height)
    NSGraphicsContext.restoreGraphicsState()
    try bitmap.representation(using: .png, properties: [:])!.write(to: file)
}
func text(_ value: String, x: CGFloat, top: CGFloat, width: CGFloat, height: CGFloat, size: CGFloat, weight: NSFont.Weight, color: NSColor, canvas: CGFloat) {
    let paragraph = NSMutableParagraphStyle(); paragraph.lineSpacing = 0
    let attrs: [NSAttributedString.Key: Any] = [.font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color, .paragraphStyle: paragraph, .kern: -size * 0.035]
    (value as NSString).draw(in: NSRect(x:x, y:canvas-top-height, width:width, height:height), withAttributes: attrs)
}
for (name,size) in [("logo.png",512),("apple-touch-icon.png",180)] {
    try render(NSSize(width:size,height:size),to:root.appendingPathComponent(name)) { h in
        blue.setFill(); NSRect(x:0,y:0,width:h,height:h).fill()
        text("d3",x:h*0.14,top:h*0.16,width:h*0.8,height:h*0.7,size:h*0.55,weight:.bold,color:.white,canvas:h)
    }
}
print("Generated the logo and touch icon.")
