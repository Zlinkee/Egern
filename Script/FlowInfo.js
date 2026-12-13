export default async function (ctx) {
  if (!isMediumWidget(ctx)) {
    return renderUnsupportedSizeWidget();
  }

  const baseName = (ctx.env?.NAME || ctx.env?.REMARK || '机场订阅').trim();
  const subUrl = (ctx.env?.URL || '').trim();
  const ua = (ctx.env?.UA || 'ClashforMeta/v1.18.0').trim();

  const result = subUrl
    ? await fetchSubscriptionInfo(ctx, subUrl, ua)
    : { ok: false, error: '未配置订阅地址 (URL)' };

  if (!result.ok) {
    return renderErrorWidget(result.error);
  }

  const { total, used, expire: expireSec } = result.data;
  const remaining = Math.max(0, total - used);

  const usedRatio = total > 0 ? Math.min(1, Math.max(0, used / total)) : 0;
  const remainRatio = Math.max(0, 1 - usedRatio);
  const remainPercent = (remainRatio * 100).toFixed(1);

  const usedColor = usedRatio >= 0.9 ? '#FF3B30' : '#FF9500';
  const unusedColor = '#10B981';

  const expireText = expireSec ? `到期 ${formatDateShort(expireSec * 1000)}` : '长期有效';
  const isPad = isPadDevice(ctx);
  const leftFontSize = isPad ? 12.5 : 13;
  const ringSize = isPad ? 110 : 112;

  return {
    type: 'widget',
    refreshAfter: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    padding: isPad ? [14, 18, 14, 18] : [12, 16, 12, 16],
    backgroundColor: {
      light: '#FFFFFF',
      dark: '#2C2C2E'
    },
    children: [
      {
        type: 'stack',
        direction: 'row',
        alignItems: 'center',
        flex: 1,
        gap: isPad ? 12 : 10,
        children: [
          {
            type: 'stack',
            direction: 'column',
            alignItems: 'start',
            flex: 1,
            gap: isPad ? 12 : 11,
            children: [
              buildLeftLine(baseName, { light: '#111827', dark: '#FFFFFF' }, leftFontSize),
              {
                type: 'stack',
                direction: 'column',
                alignItems: 'start',
                gap: isPad ? 10 : 9,
                children: [
                  buildLeftLine(`全部流量：${formatBytes(total)}`, { light: '#111827', dark: '#FFFFFF' }, leftFontSize),
                  buildLeftLine(`剩余流量：${formatBytes(remaining)}`, unusedColor, leftFontSize),
                  buildLeftLine(`已用流量：${formatBytes(used)}`, usedColor, leftFontSize),
                  buildLeftLine(expireText, { light: '#111827', dark: '#FFFFFF' }, leftFontSize)
                ]
              }
            ]
          },
          {
            type: 'stack',
            direction: 'column',
            alignItems: 'center',
            children: [
              {
                type: 'image',
                src: buildDonutChartSvg(usedRatio, usedColor, unusedColor, remainPercent),
                width: ringSize,
                height: ringSize,
                resizeMode: 'contain'
              }
            ]
          }
        ]
      }
    ]
  };
}

function isPadDevice(ctx) {
  const model = String(ctx?.device?.model || ctx?.env?.DEVICE_MODEL || '').toLowerCase();
  if (model.includes('ipad')) return true;
  const w = Number(ctx?.widgetSize?.width || ctx?.size?.width || 0);
  return w >= 360;
}

function isMediumWidget(ctx) {
  const raw =
    ctx?.widgetFamily ??
    ctx?.family ??
    ctx?.env?.WIDGET_FAMILY ??
    ctx?.env?.FAMILY ??
    '';
  const val = String(raw).trim().toLowerCase();
  if (!val) return true;
  return val === 'systemmedium' || val === 'medium';
}

function renderUnsupportedSizeWidget() {
  return {
    type: 'widget',
    refreshAfter: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    padding: [12, 16, 12, 16],
    backgroundColor: {
      light: '#FFFFFF',
      dark: '#2C2C2E'
    },
    children: [
      {
        type: 'stack',
        direction: 'row',
        alignItems: 'center',
        flex: 1,
        children: [
          { type: 'spacer' },
          {
            type: 'text',
            text: '不支持小号、大号组件、请使用中号组件',
            textAlign: 'center',
            font: { size: 12, weight: 'medium', family: 'Menlo' },
            textColor: '#FF9500',
            maxLines: 1,
            minScale: 0.65
          },
          { type: 'spacer' }
        ]
      }
    ]
  };
}

function renderErrorWidget(rawError) {
  const accentColor = '#FF9500';
  const detail = formatErrorText(rawError);
  const singleLineMessage = `订阅请求失败 · ${detail}`;

  return {
    type: 'widget',
    refreshAfter: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    padding: [12, 16, 12, 16],
    backgroundColor: {
      light: '#FFFFFF',
      dark: '#2C2C2E'
    },
    children: [
      {
        type: 'stack',
        direction: 'row',
        alignItems: 'center',
        flex: 1,
        children: [
          { type: 'spacer' },
          {
            type: 'text',
            text: singleLineMessage,
            textAlign: 'center',
            font: { size: 12, weight: 'medium', family: 'Menlo' },
            textColor: accentColor,
            maxLines: 1,
            minScale: 0.65
          },
          { type: 'spacer' }
        ]
      }
    ]
  };
}

function formatErrorText(err) {
  if (!err) return '未知网络错误';
  const msg = typeof err === 'string'
    ? err
    : (err?.message || err?.error || err?.statusText || String(err));
  const clean = msg.replace(/\s+/g, ' ').trim();
  return clean.length > 52 ? `${clean.slice(0, 49)}...` : clean;
}

async function fetchSubscriptionInfo(ctx, url, ua) {
  try {
    if (!ctx?.http?.get) {
      return { ok: false, error: '当前环境不支持 HTTP 请求' };
    }

    const resp = await ctx.http.get(url, {
      headers: {
        'User-Agent': ua
      },
      timeout: 8000
    });

    const status = Number(resp?.status ?? resp?.statusCode ?? 200);
    if (status < 200 || status >= 300) {
      return { ok: false, error: `HTTP ${status}${resp?.statusText ? ` ${resp.statusText}` : ''}` };
    }

    const headerVal = getHeaderCaseInsensitive(resp?.headers, 'subscription-userinfo') || '';
    if (!headerVal) {
      return { ok: false, error: '响应缺少流量信息' };
    }

    const parts = {};
    for (const item of headerVal.split(';')) {
      const [k, v] = item.trim().split('=');
      if (k && v !== undefined) {
        const num = Number(v.trim());
        if (!Number.isNaN(num)) {
          parts[k.trim().toLowerCase()] = num;
        }
      }
    }

    const upload = parts.upload || 0;
    const download = parts.download || 0;
    const total = parts.total || 0;
    const expire = parts.expire || 0;

    if (total <= 0) {
      return { ok: false, error: '订阅流量总量为 0 或格式无效' };
    }

    return {
      ok: true,
      data: {
        total,
        used: Math.max(0, upload + download),
        expire
      }
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.message || e?.error || String(e) || '网络连接异常'
    };
  }
}

function getHeaderCaseInsensitive(headers, targetKey) {
  if (!headers) return '';
  if (typeof headers.get === 'function') {
    return headers.get(targetKey) || '';
  }
  const lower = targetKey.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return String(v ?? '');
  }
  return '';
}

function buildLeftLine(content, color, fontSize = 13) {
  return {
    type: 'stack',
    direction: 'row',
    alignItems: 'center',
    children: [
      {
        type: 'text',
        text: content,
        textAlign: 'left',
        font: { size: fontSize, weight: 'medium', family: 'Menlo' },
        textColor: color,
        maxLines: 1,
        minScale: 0.85
      },
      { type: 'spacer' }
    ]
  };
}

function buildDonutChartSvg(usedRatio, usedColor, unusedColor, remainPercent) {
  const size = 112;
  const cx = 56;
  const cy = 56;
  const r = 43;
  const strokeWidth = 11.5;
  const circumference = 2 * Math.PI * r;

  const clampedUsed = Math.max(0, Math.min(1, usedRatio));
  const usedLength = circumference * clampedUsed;

  const parts = [
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${size} ${size}'>`,
    `<g transform='rotate(-90 ${cx} ${cy})'>`,
    `<circle cx='${cx}' cy='${cy}' r='${r}' fill='none' stroke='${unusedColor}' stroke-width='${strokeWidth}'/>`
  ];

  if (usedLength > 0.5) {
    parts.push(
      `<circle cx='${cx}' cy='${cy}' r='${r}' fill='none' stroke='${usedColor}' stroke-width='${strokeWidth}' stroke-dasharray='${usedLength.toFixed(2)} ${circumference.toFixed(2)}' stroke-linecap='round'/>`
    );
  }

  parts.push(
    `</g>`,
    `<text x='${cx}' y='${cy - 5}' text-anchor='middle' dominant-baseline='central' fill='${unusedColor}' font-size='10.5' font-weight='600' font-family='-apple-system, BlinkMacSystemFont, sans-serif'>剩余</text>`,
    `<text x='${cx}' y='${cy + 9.5}' text-anchor='middle' dominant-baseline='central' fill='${unusedColor}' font-size='12.5' font-weight='700' font-family='Menlo, monospace'>${remainPercent}%</text>`,
    `</svg>`
  );

  return `data:image/svg+xml,${parts.join('')}`;
}

function formatBytes(bytes, decimals = 2) {
  if (!bytes || bytes <= 0) return '0 B';
  const k = 1024;
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  const value = bytes / Math.pow(k, i);
  return `${value.toFixed(i === 0 ? 0 : decimals)} ${units[i]}`;
}

function formatDateShort(tsMs) {
  const d = new Date(tsMs);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
