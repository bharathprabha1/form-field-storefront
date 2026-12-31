"""Compare frozen reference against actual capture, without resizing or aligning it."""
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
import hashlib, json, math
from datetime import datetime, timezone
out=Path("docs/v7/generated")
web=Path("dist/engineering")
ref_path=Path("dist/design/reference.png")
reference=Image.open(ref_path).convert("RGB")
capture=Image.open(out/"implementation.png").convert("RGB")
assert capture.size==reference.size==(1440,600)
def stats(a,b):
    diff=ImageChops.difference(a,b)
    rms=math.sqrt(sum(v*v for v in ImageStat.Stat(diff).rms)/3)/255
    mask=diff.convert("RGB")
    count=sum(max(px)>12 for px in mask.getdata())
    return {"normalized_rmse":round(rms,6),"pixels_with_any_channel_delta_gt_12":count,"pixel_count":a.width*a.height,"fraction_gt_12":round(count/(a.width*a.height),6)}
regions={"header":(0,0,1440,80),"copy_panel":(40,80,720,600),"photo":(720,80,1400,600),"headline":(104,195,656,360),"button":(104,464,292,512)}
result=json.loads((out/"geometry.json").read_text())
result.update({"reference_sha256":hashlib.sha256(ref_path.read_bytes()).hexdigest(),"capture_sha256":hashlib.sha256((out/"implementation.png").read_bytes()).hexdigest(),"captured_at_utc":datetime.now(timezone.utc).isoformat(),"image_size":[1440,600],"overall":stats(reference,capture),"regions":{k:{"box":v,**stats(reference.crop(v),capture.crop(v))} for k,v in regions.items()},"method":"RGB pixel RMSE / 255; fraction of pixels where any RGB channel differs by >12. Lower is better, not a matching percentage. Browser font rasterization and resampling may vary. The input reference is unchanged."})
baseline=Image.open(out/"baseline.png").convert("RGB")
assert baseline.size==reference.size
result["baseline"]={**stats(reference,baseline),"capture_sha256":hashlib.sha256((out/"baseline.png").read_bytes()).hexdigest(),"method":"Same Chromium environment, V7 inner text calibration disabled. Reference unchanged."}
result["relative_rmse_reduction"]=round(1-result["overall"]["normalized_rmse"]/result["baseline"]["normalized_rmse"],6)
baseline.save(web/"baseline.webp",lossless=True)
deltas=[abs(d) for v in result["geometry"].values() for d in v["delta"].values()]
result["geometry_checks"]=len(deltas);result["max_geometry_delta_css_px"]=max(deltas)
(web/"design-results.json").write_text(json.dumps(result,indent=2)+"\n")
capture.save(web/"implementation.webp",lossless=True)
ImageChops.difference(reference,capture).point(lambda x:min(255,x*4)).save(web/"diff.webp",lossless=True)
(web/"profile-results.json").write_bytes((out/"profile-results.json").read_bytes())
print(json.dumps({k:result[k] for k in ["overall","regions","geometry_checks","max_geometry_delta_css_px"]},indent=2))
