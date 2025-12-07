interface DataPoint {
  time: number;
  temp: number;
}
/**
 * คำนวณ Linear Regression (y = mx + c) จากข้อมูลล่าสุด 10 จุด
 * และทํานายว่า "อีกกี่ชั่วโมง ความร้อนจะแตะ 100°C"
 * * @param {DataPoint[]} data - อาร์เรย์ของข้อมูล (time, temp) โดยจะใช้ 10 จุดสุดท้ายเท่านั้น
 * @returns {number | null} จำนวนชั่วโมงที่เหลือจนถึง 100°C หรือ null หากอุณหภูมิลดลงหรือข้อมูลไม่พอ
 */
export function overheatCalculator(data: DataPoint[]): number | null {
  const TARGET_TEMP = 100;
  const N_POINTS = 10;

  // 1. เลือกใช้ข้อมูล 10 จุดล่าสุด
  const recentData = data.slice(-N_POINTS);

  // ตรวจสอบว่ามีข้อมูลเพียงพอหรือไม่
  if (recentData.length < 2) {
    console.warn(
      "ข้อมูลไม่เพียงพอสำหรับ Linear Regression ต้องมีอย่างน้อย 2 จุด"
    );
    return null;
  }

  const N = recentData.length;

  // 2. คำนวณค่ารวมที่จำเป็น
  let sum_x = 0;
  let sum_y = 0;
  let sum_xy = 0;
  let sum_x_squared = 0;

  // ปรับให้ x เป็นลำดับเวลาที่สัมพันธ์กัน (1, 2, 3, ...) โดยเริ่มจาก 1
  // ซึ่งจะทำให้การทำนายง่ายขึ้น และตัวสุดท้ายคือ N
  const adjustedData = recentData.map((point, index) => ({
    x: index + 1, // x-coordinate ที่ปรับแล้ว (1 ถึง N)
    y: point.temp,
    originalTime: point.time, // เก็บเวลาเดิมไว้เพื่อการอ้างอิง
  }));

  adjustedData.forEach((point) => {
    const x = point.x;
    const y = point.y;

    sum_x += x;
    sum_y += y;
    sum_xy += x * y;
    sum_x_squared += x * x;
  });

  // 3. คำนวณ Slope (m)
  // m = (N * sum_xy - sum_x * sum_y) / (N * sum_x_squared - sum_x * sum_x)
  const denominator_m = N * sum_x_squared - sum_x * sum_x;

  // ตรวจสอบหารด้วยศูนย์ (มักจะเกิดขึ้นเมื่อ x ทุกค่าเท่ากัน)
  if (denominator_m === 0) {
    console.warn("ไม่สามารถคำนวณ Slope ได้ (denominator_m = 0)");
    return null;
  }

  const m = (N * sum_xy - sum_x * sum_y) / denominator_m;

  // 4. คำนวณ Intercept (c)
  // c = (sum_y - m * sum_x) / N
  const c = (sum_y - m * sum_x) / N;

  // 5. ตรวจสอบแนวโน้ม
  if (m <= 0) {
    console.log(
      `Slope (m) คือ ${m.toFixed(
        4
      )} ซึ่งหมายถึงอุณหภูมิลดลงหรือคงที่ จะไม่ถึง ${TARGET_TEMP}°C`
    );
    return null; // อุณหภูมิลดลงหรือคงที่ จะไม่ถึง 100°C
  }

  // 6. ทำนายเวลาที่อุณหภูมิจะถึง 100°C
  // จากสมการทำนาย: y = mx + c
  // เราต้องการหา x เมื่อ y = TARGET_TEMP:
  // TARGET_TEMP = m * x + c
  // m * x = TARGET_TEMP - c
  // x = (TARGET_TEMP - c) / m
  const predicted_x = (TARGET_TEMP - c) / m;

  // 7. คำนวณชั่วโมงที่เหลือ
  // predicted_x คือลำดับเวลาที่ปรับแล้ว (เริ่มจาก 1)
  // ชั่วโมงสุดท้ายที่เรามีข้อมูลคือ N
  const hours_remaining = predicted_x - N;

  // ตรวจสอบว่าการทำนายอยู่ในอนาคตหรือไม่
  if (hours_remaining <= 0) {
    // อุณหภูมิอาจจะสูงกว่า 100°C ไปแล้ว หรือกำลังจะถึงในตอนนี้
    // แต่การทำนายยังบอกว่ายังไม่ถึงชั่วโมงถัดไป
    console.log(`คำนวณได้ว่าอุณหภูมิถึง ${TARGET_TEMP}°C ที่ลำดับ ${predicted_x.toFixed(
      2
    )} แต่ข้อมูลล่าสุดถึงลำดับ ${N}. 
                      ถือว่าถึงแล้วหรือใกล้มาก (ชั่วโมงที่เหลือ: ${hours_remaining.toFixed(
                        2
                      )})`);
    return 0;
  }

  console.log(`สมการทำนาย: y = ${m.toFixed(4)}x + ${c.toFixed(4)}`);
  console.log(
    `ลำดับเวลาที่ทำนาย (x) เมื่อถึง ${TARGET_TEMP}°C: ${predicted_x.toFixed(2)}`
  );
  console.log(
    `ชั่วโมงที่เหลือ (Predicted X - N): ${hours_remaining.toFixed(2)}`
  );

  return hours_remaining;
}
