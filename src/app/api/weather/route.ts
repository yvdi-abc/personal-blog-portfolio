import { NextResponse } from 'next/server';

// Only a fixed city is sent to the fallback provider.
async function beijingForecast() {
  const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=39.90&longitude=116.41&current=temperature_2m,weather_code&timezone=Asia%2FShanghai", {
    next: { revalidate: 1800 }, signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) return null;
  const { current } = await response.json();
  if (!Number.isFinite(current?.temperature_2m) || !Number.isInteger(current?.weather_code)) return null;
  const code = current.weather_code;
  const [text, icon] = code === 0 ? ["晴", "100"]
    : code <= 2 ? ["多云", "101"]
    : code === 3 ? ["阴", "104"]
    : code <= 48 ? ["雾", "501"]
    : code >= 95 ? ["雷雨", "302"]
    : (code >= 71 && code <= 77) || code === 85 || code === 86 ? ["雪", "400"]
    : ["雨", "300"];
  return NextResponse.json({
    code: "200", source: "Open-Meteo", location: { name: "北京" },
    now: { temp: String(Math.round(current.temperature_2m)), text, icon }
  });
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');

    const QWEATHER_KEY = process.env.QWEATHER_API_KEY || 'your-api-key-here';

    let location: string;
    let cityName: string;

    if (lat && lon) {
      // 使用经纬度查询
      location = `${lon},${lat}`;
      cityName = "当前位置";
    } else {
      // 默认使用北京
      location = '101010100'; // 北京城市ID
      cityName = "北京";
    }

    const url = `https://devapi.qweather.com/v7/weather/now?location=${location}&key=${QWEATHER_KEY}`;

    const response = await fetch(url, {
      signal: AbortSignal.timeout(4000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      next: { revalidate: 1800 } // 缓存30分钟
    });

    const data = await response.json();

    if (data.code === "200") {
      // 如果是经纬度查询，尝试获取城市名称
      if (lat && lon && data.location?.name) {
        cityName = data.location.name;
      }

      return NextResponse.json({
        code: "200",
        now: data.now,
        location: {
          name: cityName
        }
      });
    } else {
      throw new Error('Weather API Error');
    }
  } catch {
    const forecast = await beijingForecast().catch(() => null);
    if (forecast) return forecast;
    // 返回模拟数据
    return NextResponse.json({
      code: "200",
      isMock: true,
      now: {
        temp: "22",
        text: "晴",
        icon: "100"
      },
      location: {
        name: "模拟数据"
      }
    });
  }
}
