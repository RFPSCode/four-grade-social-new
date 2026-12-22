# 3D 模型重建工具（依三視圖）

`assets/models/` 裡全部 93 個 `.glb` 都是用這裡的程式，從 `docs/turnarounds/` 的三視圖自動重建的。
不需要 Blender。

```bash
pip install numpy scipy opencv-python-headless scikit-image fast-simplification --break-system-packages
python3 tools/models3d/build93.py                  # 全部重建（約 1 分鐘）
python3 tools/models3d/build93.py --only me,giant  # 只重做幾個
python3 tools/models3d/audit.py assets/models      # 檢查：必須 FLAGGED 0
python3 tools/build.py                             # 重新組建遊戲
```

- 對照表：`docs/turnarounds/MANIFEST.csv`（圖片 → `.glb` 檔名）。換圖時保持同樣的檔名、同樣的格式
  （一張圖橫排三格：左＝正面、中＝側面、右＝背面，淺色紙張背景）。
- 人物、魔王、小怪有骨架（`Hips Spine Head LegL LegR ArmL ArmR`），遊戲的紙偶動作（`Puppet.pose`）直接轉這些骨頭；
  建築是靜態模型。
- 貼圖＝三張原圖；遊戲的 `src/art/03b_models3d.js` 依鏡頭方向只取其中一張（正面 ±62°、側面、背面），
  被手臂擋住的地方用補色，所以每個角度看都和三視圖一樣。人物和怪物會依鏡頭仰角剪切，從斜上方看仍然正對鏡頭站著。
- 去背有問題的圖（白色物體、背景很乾淨的舊渲染圖）在 `build93.py` 的 `SOLID`、`THR` 個別調整；
  側面方向判斷錯的寫進 `SIDE_OVERRIDE`。

程式說明：`seg.py` 去背 → `sheet.py` 切三格 → `recon.py` 建模與投影貼圖 → `rig.py` 骨架 → `gltf.py` 寫檔。
