import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Ruler } from "lucide-react";

export const SizeChart = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-sm text-primary hover:underline flex items-center gap-1">
          <Ruler className="h-4 w-4" />
          Size Guide
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Size Guide</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <p className="text-muted-foreground text-sm">
            All measurements are in inches. For the best fit, we recommend taking your measurements 
            and comparing them to our size chart.
          </p>

          {/* Kurta/Kurti Sizes */}
          <div>
            <h3 className="font-display text-lg font-medium mb-3">Kurta / Kurti</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-medium">Size</th>
                    <th className="text-center py-3 px-2 font-medium">Bust</th>
                    <th className="text-center py-3 px-2 font-medium">Waist</th>
                    <th className="text-center py-3 px-2 font-medium">Hip</th>
                    <th className="text-center py-3 px-2 font-medium">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: "XS", bust: "32", waist: "26", hip: "34", length: "42" },
                    { size: "S", bust: "34", waist: "28", hip: "36", length: "43" },
                    { size: "M", bust: "36", waist: "30", hip: "38", length: "44" },
                    { size: "L", bust: "38", waist: "32", hip: "40", length: "45" },
                    { size: "XL", bust: "40", waist: "34", hip: "42", length: "46" },
                    { size: "XXL", bust: "42", waist: "36", hip: "44", length: "47" },
                  ].map((row) => (
                    <tr key={row.size} className="border-b border-border/50">
                      <td className="py-3 px-2 font-medium">{row.size}</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.bust}"</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.waist}"</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.hip}"</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.length}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Sizes */}
          <div>
            <h3 className="font-display text-lg font-medium mb-3">Palazzo / Pants</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-medium">Size</th>
                    <th className="text-center py-3 px-2 font-medium">Waist</th>
                    <th className="text-center py-3 px-2 font-medium">Hip</th>
                    <th className="text-center py-3 px-2 font-medium">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: "XS", waist: "26", hip: "34", length: "38" },
                    { size: "S", waist: "28", hip: "36", length: "39" },
                    { size: "M", waist: "30", hip: "38", length: "40" },
                    { size: "L", waist: "32", hip: "40", length: "41" },
                    { size: "XL", waist: "34", hip: "42", length: "42" },
                    { size: "XXL", waist: "36", hip: "44", length: "43" },
                  ].map((row) => (
                    <tr key={row.size} className="border-b border-border/50">
                      <td className="py-3 px-2 font-medium">{row.size}</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.waist}"</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.hip}"</td>
                      <td className="text-center py-3 px-2 text-muted-foreground">{row.length}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">How to Measure</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li><strong>Bust:</strong> Measure around the fullest part of your bust</li>
              <li><strong>Waist:</strong> Measure around your natural waistline</li>
              <li><strong>Hip:</strong> Measure around the fullest part of your hips</li>
              <li><strong>Length:</strong> Measure from shoulder to desired hemline</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};