// src/app/schedule/generate/steps/Step6Generate.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Step6GenerateProps {
  onNext: () => void;
  onBack: () => void;
}

export default function Step6Generate({ onNext, onBack }: Step6GenerateProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(0);
  const [selectedComplexity, setSelectedComplexity] = useState<string>('');
  const [selectedConstraint, setSelectedConstraint] = useState<string>('');
  const [selectedGenerationType, setSelectedGenerationType] = useState<string>('');
  const [showDropdown, setShowDropdown] = useState(false);

  const generationTypes = [
    { id: 'full', label: 'کل برنامه' },
    { id: 'without-students', label: 'کل برنامه - بدون دانش‌جویان' },
    { id: 'without-classes', label: 'کل برنامه – بدون کلاس‌ها' },
    { id: 'students-only', label: 'فقط دانشجویان' },
    { id: 'classes-only', label: 'فقط کلاس‌ها' },
  ];

  const complexityOptions = [
    { id: 'normal', label: 'عادی', icon: '/images/normal.png', position: 0 },
    { id: 'hard', label: 'زیاد', icon: '/images/hard.png', position: 187 },
    { id: 'very-hard', label: 'خیلی زیاد', icon: '/images/sohard.png', position: 374 },
  ];

  const constraintOptions = [
    { id: 'simple', label: 'ساده', icon: '/images/simple.png' },
    { id: 'flexible', label: 'انعطاف‌پذیر', icon: '/images/flixble.png' },
    { id: 'strict', label: 'سخت‌گیرانه', icon: '/images/hard22.png' },
  ];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    // معکوس کردن مقدار برای جهت راست به چپ
    const reversedValue = 374 - value;
    setSliderPosition(reversedValue);

    // تشخیص نزدیک‌ترین گزینه
    if (reversedValue < 94) {
      setSelectedComplexity('normal');
    } else if (reversedValue < 281) {
      setSelectedComplexity('hard');
    } else {
      setSelectedComplexity('very-hard');
    }
  };

  const handleComplexityClick = (optionId: string) => {
    const option = complexityOptions.find((o) => o.id === optionId);
    if (option) {
      setSelectedComplexity(optionId);
      setSliderPosition(option.position);
    }
  };

  const handleSubmit = () => {
    if (!selectedComplexity || !selectedConstraint || !selectedGenerationType) {
      console.log('Missing fields:', { selectedComplexity, selectedConstraint, selectedGenerationType });
      return;
    }
    console.log('Submitting with:', { selectedComplexity, selectedConstraint, selectedGenerationType });
    onNext();
  };

  const canSubmit = selectedComplexity && selectedConstraint && selectedGenerationType;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px]"
      dir="rtl"
    >
      <div
        className="bg-white shadow-[0_0_11.2px_0_rgba(0,0,0,0.1)] flex flex-col"
        style={{
          width: 575,
          height: 720,
          borderRadius: 25,
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-center border-b border-[#E0E0E2] bg-white"
          style={{
            height: 81,
            padding: '10px 20px',
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
          }}
        >
          <div className="flex items-center justify-center w-full">
            <span
              style={{
                fontSize: 17,
                color: '#424750',
              }}
            >
              تنظیمات تولید برنامه
            </span>
          </div>
        </div>

        {/* BODY */}
        <div
          className="flex items-center justify-center overflow-y-auto"
          style={{
            flex: 1,
            padding: '30px 10px',
          }}
        >
          <div
            className="flex flex-col"
            style={{
              width: 510,
              gap: 30,
            }}
          >
            {/* پیچیدگی تولید */}
            <div
              className="bg-white border-[1.2px] border-[#E0E0E2] relative"
              style={{
                width: 510,
                height: 220,
                borderRadius: 8,
              }}
            >
              <div
                className="absolute bg-white"
                style={{
                  top: -14,
                  right: 20,
                  padding: '6px 10px',
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  پیچیدگی تولید
                </span>
              </div>

              <div
                className="flex items-center justify-center"
                style={{
                  height: '100%',
                  padding: 10,
                }}
              >
                <div
                  className="flex flex-col"
                  style={{
                    width: 400,
                    gap: 16,
                  }}
                >
                  {/* Options */}
                  <div className="flex justify-between">
                    {complexityOptions.map((option) => (
                      <div
                        key={option.id}
                        className="flex flex-col items-center cursor-pointer"
                        style={{ gap: 16 }}
                        onClick={() => handleComplexityClick(option.id)}
                      >
                        <div
                          style={{
                            width: 68,
                            height: 88,
                          }}
                        >
                          <Image
                            src={option.icon}
                            alt={option.label}
                            width={68}
                            height={88}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: 14,
                            color: '#424750',
                            textAlign: 'center',
                          }}
                        >
                          {option.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Slider */}
                  <div className="relative" style={{ width: 400, height: 27 }}>
                    <div
                      className="absolute"
                      style={{
                        width: '100%',
                        height: 3,
                        background: '#E0E0E2',
                        top: 12,
                      }}
                    />
                    <input
                      type="range"
                      min="0"
                      max="374"
                      value={374 - sliderPosition}
                      onChange={handleSliderChange}
                      className="absolute opacity-0 cursor-pointer"
                      style={{
                        width: '100%',
                        height: 27,
                        top: 0,
                        left: 0,
                        zIndex: 10,
                      }}
                    />
                    <div
                      className="absolute pointer-events-none"
                      style={{
                        width: 26,
                        height: 27,
                        right: sliderPosition,
                        transition: 'right 0.3s ease',
                        top: 0,
                      }}
                    >
                      <Image
                        src="/images/flesh.png"
                        alt="slider"
                        width={26}
                        height={27}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* محدودیت */}
            <div
              className="bg-white border-[1.2px] border-[#E0E0E2] relative"
              style={{
                width: 510,
                height: 190,
                borderRadius: 8,
              }}
            >
              <div
                className="absolute bg-white"
                style={{
                  top: -14,
                  right: 20,
                  padding: '6px 10px',
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    color: '#424750',
                  }}
                >
                  محدودیت
                </span>
              </div>

              <div
                className="flex items-center justify-center"
                style={{
                  height: '100%',
                  padding: 10,
                }}
              >
                <div className="flex justify-between" style={{ width: 400 }}>
                  {constraintOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex flex-col items-center cursor-pointer"
                      style={{ gap: 16 }}
                      onClick={() => setSelectedConstraint(option.id)}
                    >
                      <div
                        style={{
                          width: 66,
                          height: 69,
                        }}
                      >
                        <Image
                          src={option.icon}
                          alt={option.label}
                          width={66}
                          height={69}
                        />
                      </div>
                      <div className="flex items-center" style={{ gap: 6 }}>
                        <div
                          className="bg-white border rounded cursor-pointer flex items-center justify-center"
                          style={{
                            width: 16,
                            height: 16,
                            borderWidth: '1.5px',
                            borderColor: selectedConstraint === option.id ? '#0099CC' : '#A1A3A8',
                          }}
                        >
                          {selectedConstraint === option.id && (
                            <div
                              className="bg-[#0099CC] rounded"
                              style={{
                                width: 10,
                                height: 10,
                              }}
                            />
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: 14,
                            color: '#424750',
                            textAlign: 'center',
                          }}
                        >
                          {option.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* نوع تولید برنامه */}
            <div
              className="flex flex-col"
              style={{
                width: 510,
                gap: 14,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  color: '#424750',
                }}
              >
                لطفا نوع تولید برنامه مورد نظرتان را انتخاب کنید
              </span>

              <div className="relative">
                <div
                  className="bg-white border border-[#E0E0E2] rounded-lg cursor-pointer flex items-center justify-between"
                  style={{
                    width: 510,
                    height: 45,
                    padding: 10,
                  }}
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <span
                    style={{
                      fontSize: 14,
                      color: selectedGenerationType ? '#424750' : '#A1A3A8',
                    }}
                  >
                    {selectedGenerationType
                      ? generationTypes.find((t) => t.id === selectedGenerationType)?.label
                      : 'انتخاب کنید'}
                  </span>
                  <Image
                    src="/icons/flash.svg"
                    alt="arrow"
                    width={16}
                    height={16}
                    style={{
                      transform: showDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </div>

                {showDropdown && (
                  <div
                    className="absolute bg-white border border-[#E0E0E2] rounded-lg shadow-lg z-10"
                    style={{
                      width: 510,
                      top: 50,
                      padding: '10px 0',
                    }}
                  >
                    {generationTypes.map((type) => (
                      <div
                        key={type.id}
                        className="cursor-pointer hover:bg-gray-50"
                        style={{
                          padding: '10px 20px',
                        }}
                        onClick={() => {
                          setSelectedGenerationType(type.id);
                          setShowDropdown(false);
                        }}
                      >
                        <span
                          style={{
                            fontSize: 14,
                            color: '#424750',
                          }}
                        >
                          {type.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div
          className="flex items-center justify-center bg-white border-t border-[#E0E0E2]"
          style={{
            height: 80,
            padding: '10px 20px',
            borderBottomLeftRadius: 25,
            borderBottomRightRadius: 25,
          }}
        >
          <div
            className="flex items-center justify-between"
            style={{
              width: 510,
              gap: 40,
            }}
          >
            <button
              onClick={onBack}
              className="border border-[#E0E0E2] rounded-[15px] flex items-center justify-center"
              style={{
                width: 140,
                height: 46,
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  color: '#424750',
                }}
              >
                بازگشت
              </span>
            </button>

            <div className="flex items-center" style={{ gap: 8 }}>
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="rounded-[15px] flex items-center justify-center transition-all"
                style={{
                  width: 140,
                  height: 46,
                  backgroundColor: canSubmit ? '#0099CC' : '#E0E0E2',
                  cursor: canSubmit ? 'pointer' : 'not-allowed',
                  opacity: canSubmit ? 1 : 0.6,
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    color: '#FFFFFF',
                  }}
                >
                  تایید
                </span>
              </button>

              <button
                onClick={onBack}
                className="bg-white border border-[#E0E0E2] rounded-[15px] flex items-center justify-center"
                style={{
                  width: 95,
                  height: 46,
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                  color: '#424750',
                }}
              >
                لغو
              </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
