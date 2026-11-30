import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useEffect, useState } from "react";

const toThaiNumber = (number: number) => {
  const thaiNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return number
    .toString()
    .split("")
    .map((char) => {
      if (char === ".") {
        return ".";
      }
      const digit = parseInt(char, 10);
      return isNaN(digit) ? char : thaiNumbers[digit];
    })
    .join("");
};

const criteriaData = [
  {
    number: "2",
    point: 2,
    label: "p1",
    title: "1. การระบุปัญหาจากการเตรียมยาเคมีบําบัดโดยนิสิต/นักศึกษา",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>สามารถลำดับความสำคัญของปัญหาที่ต้องได้รับการแก้ไขได้</li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>ระบุปัญหาได้ครบถ้วน</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุปัญหาจากการเตรียมยาเคมีบำบัดที่เกิดขึ้นได้อย่างตรงประเด็น
        </li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>ไม่สามารถระบุปัญหาจากการเตรียมยาเคมีบำบัดได้</li>
      </ul>
    ),
  },

  {
    number: "1",
    point: 1,
    label: "p2",
    title: "2. ระบุข้อมูลที่สัมพันธ์กับปัญหาจากการเตรียมยาเคมีบำบัด",
    superd: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุข้อมูลที่สอดคล้องกับปัญหาได้อย่างถูกต้อง ตรงประเด็น
          และระบุได้ว่าข้อมูลสำคัญใดที่ขาดหายไป
        </li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุข้อมูลได้ถูกต้องครบถ้วนแต่ยังไม่รู้ว่าข้อมูลสำคัญใดที่ขาดหายไป
        </li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุข้อมูลที่มีความสอดคล้องกับปัญหาได้อย่างครอบคลุมเป็นส่วนใหญ่
          หรือไม่มีข้อมูลที่ไม่จำเป็น
        </li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>
          ไม่สามารถระบุข้อมูลที่สอดคล้องกับปัญหาได้ หรือระบุได้เพียงเล็กน้อย
          หรือมีข้อมูลที่ไม่จำเป็นและไม่เกี่ยวข้องกับปัญหา
        </li>
      </ul>
    ),
  },
  {
    number: "3",
    point: 3,
    label: "p3",
    title: "3. การประเมินสาเหตุ วิเคราะห์ปัญหาจากการเตรียมยาเคมีบำบัด",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>
          วิเคราะห์เชื่อมโยงสาเหตุและปัญหาที่เกิดจากการเตรียมยาเคมีบำบัดได้อย่างเข้าใจ
        </li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>ระบุสาเหตุของปัญหาการเตรียมยาเคมีบำบัดได้ครบถ้วน</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุสาเหตุของปัญหาจากการเตรียมยาเคมีบำบัดได้อย่างตรงประเด็น
        </li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>
          ไม่สามารถระบุสาเหตุของปัญหาจากการเตรียมยาเคมีบำบัด
          หรือระบุได้แต่ไม่ตรงประเด็น
        </li>
      </ul>
    ),
  },

  {
    number: "2",
    point: 2,
    label: "p4",
    title: "4. แผนการแก้ไขปัญหาจากการเตรียมยาเคมีบำบัด",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>มีความเหมาะสม และสอดคล้องกับบริบทในสถานการณ์จริง</li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>สามารถระบุแผนการแก้ไขปัญหาได้ครบถ้วน ตรงประเด็น และทำได้จริง</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>
          สามารถระบุแผนการแก้ไขปัญหาที่สอดคล้องกับสาเหตุของปัญหาและเป็นไปตามหลักฐานวิชาการ
        </li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>
          ไม่สามารถระบุแผนการแก้ไขปัญหา
          หรือระบุได้แต่ไม่เป็นไปตามหลักฐานอ้างอิงทางวิชาการ
        </li>
      </ul>
    ),
  },

  {
    number: "2",
    point: 2,
    label: "p5",
    title: "5. แผนการติดตามการแก้ไขปัญหาจากการเตรียมยาเคมีบำบัด",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>มีความเหมาะสมและสอดคล้องกับบริบทในสถานการณ์จริง</li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>
          วางแผนติดตามได้อย่างครบถ้วน ตรงประเด็น
          และกำหนดแผนตัวชี้วัดที่ใช้ติดตามได้จริง
        </li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>สามารถวางแผนการติดตามการแก้ไขปัญหาได้อย่างครอบคลุม</li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>ไม่สามารถวางแผนการติดตามการแก้ไขปัญหาได้อย่างครอบคลุม ครบถ้วน</li>
      </ul>
    ),
  },

  {
    number: "1",
    point: 1,
    label: "p6",
    title: "6. แผนการป้องกันปัญหาจากการเตรียมยาเคมีบำบัด",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>มีความเหมาะสม สอดคล้องกับบริบทในสถานการณ์จริง</li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>ระบุแผนได้ครบถ้วน ตรงประเด็น และทำได้จริง</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>ระบุแผนสำหรับป้องกันปัญหาได้อย่างครอบคลุม</li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>
          ไม่สามารถ
          หรือทำแต่ไม่ครบถ้วนในการวางแผนป้องกันปัญหาจากการเตรียมยาเคมีบำบัด
        </li>
      </ul>
    ),
  },

  {
    number: "1",
    point: 1,
    label: "p7",
    title: "7. การใช้หลักฐานทางวิชาการ",
    superd: (
      <ul className="list-disc pl-4">
        <li>ใช้ข้อมูลที่น่าเชื่อถือ สอดคล้อง ทันสมัย และครบถ้วน</li>
        <li>เลือกระดับของหลักฐานทางวิชาการได้เหมาะสมกับปัญหาที่เสนอ</li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>ใช้ข้อมูลที่น่าเชื่อถือ สอดคล้อง ทันสมัย แต่ไม่ครบถ้วน</li>
        <li>เลือกระดับของหลักฐานฯ ได้เหมาะสมกับปัญหาที่เสนอ</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>ใช้ข้อมูลน่าเชื่อถือ สอดคล้อง แต่ไม่ทันสมัย และไม่ครบถ้วน</li>
        <li>เลือกระดับของหลักฐานฯ ได้เหมาะสมกับปัญหาที่เสนอ</li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>ใช้ข้อมูลที่ไม่น่าเชื่อถือ ไม่สอดคล้อง ไม่ทันสมัย และไม่ครบถ้วน</li>
        <li>เลือกระดับของหลักฐานทางวิชาการได้ไม่เหมาะสมกับปัญหาที่เสนอ</li>
      </ul>
    ),
  },

  {
    number: "1",
    point: 1,
    label: "p8",
    title: "8. วิธีการนำเสนอ",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>
          นำเข้าสู่เนื้อหาได้น่าสนใจ
          และใช้เทคนิคการนำเสนอที่สามารถสร้างการมีส่วนร่วมของผู้ฟัง
        </li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>
          การสื่อสารให้ผู้ฟังเข้าใจได้เหมาะสม เช่น เสียงดัง ชัดเจน เร็วพอดี
          ศัพท์เข้าใจง่าย ออกเสียงถูก ใช้ท่าทางและสบตาเหมาะสม
        </li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>ปริมาณเนื้อหามีความเหมาะสมกับเวลาที่กำหนด</li>
        <li>มีความเหมาะสมของลำดับในการนำเสนอที่ง่ายต่อการติดตาม</li>
        <li>เนื้อหาเอกสารและสื่อประกอบการนำเสนอสะกดถูกต้อง ชัดเจน น่าสนใจ</li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>ปริมาณเนื้อหา/ลำดับการนำเสนอไม่เหมาะสมกับเวลาที่กำหนด</li>
        <li>เอกสารและสื่อสะกดผิดมาก ไม่ชัดเจน หรือขนาดตัวอักษรเล็กมาก</li>
        <li>ไม่สามารถสื่อสารให้ผู้ฟังเข้าใจได้ หรือทำให้เกิดความสับสน</li>
      </ul>
    ),
  },

  {
    number: "2",
    point: 2,
    label: "p9",
    title: "9. การตอบคำถาม (เน้นคุณภาพในการตอบมากกว่าปริมาณ)",
    superd: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ดีร่วมกับ</li>
        <li>
          สามารถสังเคราะห์คำตอบได้ด้วยตนเอง
          โดยอ้างอิงจากองค์ความรู้พื้นฐานเมื่อไม่มีหลักฐานชัดเจน
        </li>
      </ul>
    ),
    good: (
      <ul className="list-disc pl-4">
        <li>มีคุณสมบัติตามเกณฑ์ผ่านร่วมกับ</li>
        <li>สามารถสื่อสารให้ผู้ฟังเข้าใจได้อย่างตรงประเด็น</li>
      </ul>
    ),
    pass: (
      <ul className="list-disc pl-4">
        <li>
          ตอบคำถามส่วนใหญ่ได้ถูกต้อง
          โดยมีหลักฐานทางวิชาการอ้างอิงได้อย่างเหมาะสมกับระดับความรู้ของนิสิต/นักศึกษา
        </li>
      </ul>
    ),
    fail: (
      <ul className="list-disc pl-4">
        <li>
          ไม่สามารถตอบคำถามได้อย่างถูกต้อง หรือตอบโดยไม่มีหลักฐานทางวิชาการ
          หรือไม่สัมพันธ์กับองค์ความรู้พื้นฐาน
        </li>
      </ul>
    ),
  },
];

export default function Page(props: any) {
  const { form: parentForm, isSubmit, setFormValidated, isClick } = props;

  const [data, setData] = useState({
    p1: parentForm.getValues("result.p1") || "",
    p2: parentForm.getValues("result.p2") || "",
    p3: parentForm.getValues("result.p3") || "",
    p4: parentForm.getValues("result.p4") || "",
    p5: parentForm.getValues("result.p5") || "",

    strength: parentForm.getValues("result.strength") || "",
    improvement: parentForm.getValues("result.improvement") || "",
  });

  useEffect(() => {
    setFormValidated(handleCheckValid());
  }, [isSubmit, isClick, data]);

  const setDataValue = (key: string, value: string) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
    parentForm.setValue(`result.${key}`, value);
  };

  const handleCheckValid = () => {
    const keyList = ["locationOther", "communicatorOther"];
    return !Object.keys(data).some((key) => {
      if (!keyList.includes(key)) {
        const value = data[key as keyof typeof data];
        if (!value) {
          return true;
        }
      }
      return false;
    });
  };

  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-12 ">
      <div className="sm:col-span-12 ">
        <div className="rounded-md bg-yellow-50 p-4 border border-yellow-200">
          <p className="text-sm mb-2">
            <strong>คำชี้แจง</strong>
          </p>
          <p className="text-xs sm:text-sm mb-4">
            ให้ท่านพิจารณาความสามารถของนักศึกษาตามเกณฑ์ที่กำหนดที่ตรงกับทักษะและความสามารถของนิสิต/นักศึกษาที่
            ท่านดูแลมากที่สุด (ประเมินทั้งในและนอกเวลาการฝึกปฏิบัติงานฯ)
            โดยเกณฑ์ในขั้นที่สูงกว่า (ซ้ายมือ) นักศึกษาจะต้องแสดงถึง
            เกณฑ์ในขั้นที่ต่ำกว่า (ทางขวามือ) ด้วยก่อน
            และเมื่อนักศึกษามีความสามารถตรงตามเกณฑ์ในระดับใด จึงให้ท่านระบุคะแนน
            ของนักศึกษาตามช่วงในช่วงเกณฑ์ที่ท่านพิจารณานั้นโดยทำเครื่องหมาย ✗
            ลงในช่องที่อยู่ท้ายหัวข้อที่ประเมินแต่ละหัวข้อ
            <br />
            ตัวอย่างเช่น หากท่านประเมินนักศึกษาว่ามีความสามารถในหัวข้อ{" "}
            <b> “วิธีการนำเสนอ” </b>อยู่ในเกณฑ์ <b>ดี</b> (8–9 คะแนน)
            ท่านสามารถเลือกให้คะแนน 8 หรือ 9 แก่นักศึกษาได้
            ทั้งนี้ขึ้นกับความเห็นของท่าน
          </p>
        </div>
      </div>

      <div className="sm:col-span-12 py-2">
        <p className="text-center text-md font-bold">แบบฟอร์มการประเมิน</p>
      </div>

      <div className="sm:col-span-12">
        <div className="border rounded-md">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th
                  className="p-2 border text-center text-sm"
                  style={{ width: "15%" }}
                >
                  หัวข้อการประเมิน
                </th>
                <th
                  className="=p-2 border text-center text-sm"
                  style={{ width: "20%" }}
                >
                  ดีมาก <div className="text-xs">(10 คะแนน)</div>
                </th>
                <th
                  className="p-2 border text-center text-sm"
                  style={{ width: "20%" }}
                >
                  ดี <div className="text-xs">(8-9 คะแนน)</div>
                </th>
                <th
                  className="=p-2 border text-center text-sm"
                  style={{ width: "20%" }}
                >
                  ผ่าน <div className="text-xs">(6-7 คะแนน)</div>
                </th>
                <th
                  className="=p-2 border text-center text-sm"
                  style={{ width: "20%" }}
                >
                  ควรปรับปรุง <div className="text-xs">(0-5 คะแนน)</div>
                </th>
                <th
                  className="=p-2 border text-center text-sm"
                  style={{ width: "5%" }}
                >
                  น้ําหนัก
                </th>
              </tr>
            </thead>

            {criteriaData.map((item: any, key) => {
              return (
                <tbody key={key}>
                  {item.head === 1 ? (
                    <tr className="bg-slate-100">
                      <td
                        colSpan={6}
                        className="p-2 border font-semibold  text-sm"
                      >
                        {item.title}
                      </td>
                    </tr>
                  ) : (
                    <>
                      <tr>
                        <td className="p-2 border font-medium align-top text-sm">
                          {item.title}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          {item.superd}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          {item.good}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          {item.pass}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          {item.fail}
                        </td>
                        <td className="p-2 border align-top text-center  text-sm">
                          {item.number}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2 border align-top text-sm">
                          คะแนนที่ได้ x {item.number} ={" "}
                          {data[item.label as keyof typeof data] === ""
                            ? "__"
                            : data[item.label as keyof typeof data] === "N/A"
                            ? "N/A"
                            : toThaiNumber(
                                data[item.label as keyof typeof data] *
                                  item.point
                              )}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          <div className="flex flex-col items-center justify-center h-full">
                            <RadioGroup
                              onValueChange={(value) =>
                                setDataValue(item.label, value)
                              }
                              value={data[item.label as keyof typeof data]}
                              className="flex flex-row items-center gap-8 justify-center w-full"
                            >
                              {[
                                {
                                  label: "10",
                                  value: "10",
                                },
                              ].map((radio) => (
                                <div
                                  className="flex flex-col items-center"
                                  key={radio.value}
                                >
                                  <RadioGroupItem
                                    value={radio.value}
                                    className={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? "border-2 border-red-600"
                                        : ""
                                    }
                                    aria-invalid={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                    }
                                  />
                                  <label
                                    className={
                                      "text-xs mt-1" +
                                      (isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? " text-red-600"
                                        : "")
                                    }
                                  >
                                    {radio.label}
                                  </label>
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        </td>
                        {/* ดี (8-9 คะแนน) */}
                        <td className="p-2 border align-top text-sm">
                          {item.dis96 || item.dis91 ? null : (
                            <div className="flex flex-col items-center justify-center h-full">
                              <RadioGroup
                                onValueChange={(value) =>
                                  setDataValue(item.label, value)
                                }
                                value={data[item.label as keyof typeof data]}
                                className="flex flex-row items-center gap-8 justify-center w-full"
                              >
                                {[
                                  {
                                    label: "9",
                                    value: "9",
                                  },
                                  {
                                    label: "8",
                                    value: "8",
                                  },
                                ].map((radio) => (
                                  <div
                                    className="flex flex-col items-center"
                                    key={radio.value}
                                  >
                                    <RadioGroupItem
                                      value={radio.value}
                                      className={
                                        isSubmit &&
                                        !data[item.label as keyof typeof data]
                                          ? "border-2 border-red-600"
                                          : ""
                                      }
                                      aria-invalid={
                                        isSubmit &&
                                        !data[item.label as keyof typeof data]
                                      }
                                    />
                                    <label
                                      className={
                                        "text-xs mt-1" +
                                        (isSubmit &&
                                        !data[item.label as keyof typeof data]
                                          ? " text-red-600"
                                          : "")
                                      }
                                    >
                                      {radio.label}
                                    </label>
                                  </div>
                                ))}
                              </RadioGroup>
                            </div>
                          )}
                        </td>
                        {/* ผ่าน (6-7 คะแนน) */}
                        <td className="p-2 border align-top text-sm">
                          {item.dis96 || item.dis91 ? null : (
                            <div className="flex flex-col items-center justify-center h-full">
                              <RadioGroup
                                onValueChange={(value) =>
                                  setDataValue(item.label, value)
                                }
                                value={data[item.label as keyof typeof data]}
                                className="flex flex-row items-center gap-8 justify-center w-full"
                              >
                                {[
                                  {
                                    label: "7",
                                    value: "7",
                                  },
                                  {
                                    label: "6",
                                    value: "6",
                                  },
                                ].map((radio) => (
                                  <div
                                    className="flex flex-col items-center"
                                    key={radio.value}
                                  >
                                    <RadioGroupItem
                                      value={radio.value}
                                      className={
                                        isSubmit &&
                                        !data[item.label as keyof typeof data]
                                          ? "border-2 border-red-600"
                                          : ""
                                      }
                                      aria-invalid={
                                        isSubmit &&
                                        !data[item.label as keyof typeof data]
                                      }
                                    />
                                    <label
                                      className={
                                        "text-xs mt-1" +
                                        (isSubmit &&
                                        !data[item.label as keyof typeof data]
                                          ? " text-red-600"
                                          : "")
                                      }
                                    >
                                      {radio.label}
                                    </label>
                                  </div>
                                ))}
                              </RadioGroup>
                            </div>
                          )}
                        </td>
                        <td className="p-2 border align-top text-sm">
                          <div className="flex flex-col items-center justify-center h-full">
                            <RadioGroup
                              onValueChange={(value) =>
                                setDataValue(item.label, value)
                              }
                              value={data[item.label as keyof typeof data]}
                              className="flex flex-row items-center gap-2 justify-center w-full"
                            >
                              {(item.dis91
                                ? [
                                    {
                                      label: "0",
                                      value: "0",
                                    },
                                  ]
                                : [
                                    {
                                      label: "5",
                                      value: "5",
                                    },
                                    {
                                      label: "4",
                                      value: "4",
                                    },
                                    {
                                      label: "3",
                                      value: "3",
                                    },
                                    {
                                      label: "2",
                                      value: "2",
                                    },
                                    {
                                      label: "1",
                                      value: "1",
                                    },
                                    {
                                      label: "0",
                                      value: "0",
                                    },
                                  ]
                              ).map((radio) => (
                                <div
                                  className="flex flex-col items-center"
                                  key={radio.value}
                                >
                                  <RadioGroupItem
                                    value={radio.value}
                                    className={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? "border-2 border-red-600"
                                        : ""
                                    }
                                    aria-invalid={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                    }
                                  />
                                  <label
                                    className={
                                      "text-xs mt-1" +
                                      (isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? " text-red-600"
                                        : "")
                                    }
                                  >
                                    {radio.label}
                                  </label>
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        </td>
                        <td className="p-2 border align-top text-sm">
                          <div className="flex flex-col items-center justify-center h-full">
                            <RadioGroup
                              onValueChange={(value) =>
                                setDataValue(item.label, value)
                              }
                              value={data[item.label as keyof typeof data]}
                              className="flex flex-row items-center gap-8 justify-center w-full"
                            >
                              {[
                                {
                                  label: "N/A",
                                  value: "N/A",
                                },
                              ].map((radio) => (
                                <div
                                  className="flex flex-col items-center"
                                  key={radio.value}
                                >
                                  <RadioGroupItem
                                    value={radio.value}
                                    className={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? "border-2 border-red-600"
                                        : ""
                                    }
                                    aria-invalid={
                                      isSubmit &&
                                      !data[item.label as keyof typeof data]
                                    }
                                  />
                                  <label
                                    className={
                                      "text-xs mt-1" +
                                      (isSubmit &&
                                      !data[item.label as keyof typeof data]
                                        ? " text-red-600"
                                        : "")
                                    }
                                  >
                                    {radio.label}
                                  </label>
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              );
            })}

            <tbody>
              <tr>
                <td
                  colSpan={6}
                  className="p-2 border align-top text-center text-md"
                >
                  {(() => {
                    // คำนวณคะแนนรวม
                    let totalScore = 0;
                    let hasNA = false;

                    criteriaData.forEach((item: any) => {
                      // ข้าม header rows
                      if (item.head === 1 || !item.label || !item.point) return;
                      
                      const value = data[item.label as keyof typeof data];
                      if (value === "N/A") {
                        hasNA = true;
                      } else if (value && value !== "") {
                        totalScore += parseFloat(value) * item.point;
                      }
                    });

                    // คำนวณคะแนนเต็ม 10
                    const finalScore = (totalScore / 150) * 10;
                    const displayScore = hasNA ? "N/A" : toThaiNumber(parseFloat(finalScore.toFixed(2)));

                    return (
                      <>
                        ปรับให้เป็นคะแนนเต็ม 10 คะแนน =
                        <span className="font-mono">
                          ({totalScore > 0 ? toThaiNumber(totalScore) : "__"} &divide; 150) &times; 10
                        </span>
                        &nbsp;= <span data-summary-score data-summary-score-unit="/ 10" className="font-bold">{totalScore > 0 ? displayScore : "______"}</span> คะแนน
                      </>
                    );
                  })()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="sm:col-span-12">
        <div className="pt-4 pb-4">
          <h3 className="font-semibold mb-3 text-sm">
            การสะท้อน (Feedback) ให้แก่นิสิต/นักศึกษา
          </h3>
          <div className="border rounded-md">
            <table className="w-full border-collapse">
              <tbody>
                <tr className="border-b">
                  <td className="p-2 border text-center text-sm" width="100px">
                    จุดแข็ง
                  </td>
                  <td className="p-2 border">
                    <Textarea
                      placeholder="จุดแข็งของนิสิต/นักศึกษา"
                      className={
                        "min-h-24 border-0 focus-visible:ring-0 resize-none text-sm" +
                        (isSubmit && !data.strength
                          ? " border-2 border-red-600"
                          : "")
                      }
                      onChange={(e) => {
                        setDataValue("strength", e.target.value);
                      }}
                      value={data.strength}
                    />

                    {isSubmit && !data.strength && (
                      <p className="text-xs text-red-600 mt-1 text-center">
                        กรุณากรอกจุดแข็งของนิสิต/นักศึกษา
                      </p>
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border text-center text-sm">
                    จุดที่ควรปรับปรุง
                  </td>
                  <td className="p-2 border">
                    <Textarea
                      placeholder="จุดที่ควรปรับปรุงของนิสิต/นักศึกษา"
                      className={
                        "min-h-24 border-0 focus-visible:ring-0 resize-none text-sm" +
                        (isSubmit && !data.improvement
                          ? " border-2 border-red-600"
                          : "")
                      }
                      onChange={(e) => {
                        setDataValue("improvement", e.target.value);
                      }}
                      value={data.improvement}
                    />
                    {isSubmit && !data.improvement && (
                      <p className="text-xs text-red-600 mt-1 text-center">
                        กรุณากรอกจุดที่ควรปรับปรุง
                      </p>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
