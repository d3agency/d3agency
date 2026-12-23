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
if CommandLine.arguments.contains("--cards") {
    let cards: [(name: String, title: String, routes: [[(Int, Int)]])] = [
        ("website-design", "Website design\nand development", [[(0, 1), (2, 1), (2, 3)]]),
        ("mvp-development", "Web apps and\nMVP development", [[(0, 4), (1, 4), (1, 2), (3, 2), (3, 0), (4, 0)]]),
        ("crm-automation", "CRM and workflow\nautomation", [[(0, 2), (2, 2), (2, 0), (4, 0)], [(2, 2), (2, 4), (4, 4)]]),
        ("case-studies", "Case studies", [[(0, 3)], [(2, 2)], [(4, 1)]]),
        ("mahemdavad-ahmedabad", "Web development\nin Mahemdavad and\nAhmedabad", [[(0, 3), (4, 1)]]),
        ("privacy", "Privacy policy", [[(1, 1), (3, 1), (3, 3), (1, 3), (1, 1)]]),
        ("guides", "Guides", [[(0, 1), (4, 1)], [(0, 2), (3, 2)], [(0, 3), (2, 3)]]),
        ("guide-website-cost-ahmedabad", "What a business\nwebsite costs in\nAhmedabad", [[(0, 4), (1, 4), (1, 3), (2, 3), (2, 1), (3, 1), (3, 0)]]),
        ("guide-web-development-companies-ahmedabad", "Web development\ncompanies in\nAhmedabad", [[(0, 0)], [(2, 0)], [(4, 0)], [(1, 2)], [(3, 2)], [(2, 4)]]),
        ("guide-website-form-to-crm", "Connecting a\nwebsite form\nto a CRM", [[(0, 2), (2, 2), (2, 4)], [(2, 2), (4, 2)]]),
    ]
    let paper = color(0xF3F7FF)
    let yellow = color(0xF4EE50)
    let tiles = [color(0x1B479C), color(0x0B3488)]
    let unit: CGFloat = 76
    func center(_ tile: (Int, Int)) -> NSPoint {
        NSPoint(x: 710 + (CGFloat(tile.0) + 0.5) * unit, y: 125 + (4.5 - CGFloat(tile.1)) * unit)
    }

    for card in cards {
        let file = root.appendingPathComponent("og/\(card.name).png")
        try render(NSSize(width: 1200, height: 630), to: file) { h in
            color(0x073998).setFill()
            NSRect(x: 0, y: 0, width: 1200, height: h).fill()
            text("d3tech", x: 82, top: 118, width: 260, height: 60, size: 42, weight: .bold, color: yellow, canvas: h)
            text(card.title, x: 80, top: 204, width: 600, height: 252, size: 61, weight: .bold, color: paper, canvas: h)
            text("d3tech.agency", x: 82, top: 480, width: 280, height: 40, size: 23, weight: .medium, color: paper, canvas: h)

            for row in 0..<5 {
                for column in 0..<5 {
                    let point = center((column, row))
                    tiles[(row + column) % 2].setFill()
                    NSRect(x: point.x - unit / 2, y: point.y - unit / 2, width: unit, height: unit).fill()
                }
            }
            color(0x7292C7).setStroke()
            NSBezierPath(rect: NSRect(x: 710, y: 125, width: 5 * unit, height: 5 * unit)).stroke()
            for route in card.routes {
                let points = route.map(center)
                let line = NSBezierPath()
                line.move(to: points[0])
                for point in points.dropFirst() { line.line(to: point) }
                line.lineWidth = 4
                yellow.setStroke()
                line.stroke()
                yellow.setFill()
                for point in points {
                    NSRect(x: point.x - 12, y: point.y - 12, width: 24, height: 24).fill()
                }
            }
        }
    }
    print("Generated \(cards.count) page-specific social cards.")
} else {
    for (name,size) in [("logo.png",512),("apple-touch-icon.png",180)] {
        try render(NSSize(width:size,height:size),to:root.appendingPathComponent(name)) { h in
            blue.setFill(); NSRect(x:0,y:0,width:h,height:h).fill()
            text("d3",x:h*0.14,top:h*0.16,width:h*0.8,height:h*0.7,size:h*0.55,weight:.bold,color:.white,canvas:h)
        }
    }
    print("Generated the logo and touch icon.")
}
