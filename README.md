# 篮球备赛训练周计划网页

这是根据 `一周安排总览.md` 制作的静态可视化网页，适合部署到 Vercel 后在手机训练时查看。

## 本地预览

```bash
python -m http.server 3000
```

打开 `http://localhost:3000`。

## 部署到 Vercel

```bash
npx --yes vercel@50.28.0 deploy --prod --yes
```

如果还没有登录 Vercel，先运行：

```bash
npx --yes vercel@50.28.0 login
```

也可以使用 Vercel Token 直接部署：

```bash
npx --yes vercel@50.28.0 deploy --prod --yes --token=你的_TOKEN
```
