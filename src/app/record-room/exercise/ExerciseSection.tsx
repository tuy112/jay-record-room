'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './style.module.css';

interface ExerciseRecord {
      id: number;
      image: string;
      exerciseDate: string;
      title: string;
      memo: string;
}

interface ExerciseForm {
      exerciseDate: string;
      title: string;
      memo: string;
}

export default function ExerciseSection() {
      const fileInputRef = useRef<HTMLInputElement>(null);
      const [preview, setPreview] = useState<string>('');
      const [form, setForm] = useState<ExerciseForm>({
            exerciseDate: new Date().toISOString().slice(0, 10),
            title: '',
            memo: ''
      });
      const [records, setRecords] = useState<ExerciseRecord[]>([]);

      const [currentPage, setCurrentPage] = useState(1);
      const [pageSize, setPageSize] = useState(6);

      // 페이지네이션
      useEffect(() => {
            const updatePageSize = () => {
                  setPageSize(
                        window.innerWidth <= 768 ? 4 : 6
                  );
            };

            updatePageSize();
            window.addEventListener('resize', updatePageSize);
            return () => {
                  window.removeEventListener('resize', updatePageSize);
            };
      }, []);
      
      const totalPages = Math.ceil(records.length / pageSize);
      const startIndex = (currentPage - 1) * pageSize;
      const visibleRecords = records.slice(
            startIndex,
            startIndex + pageSize
      );

      // 1. 사진 선택
      const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];

            if (!file) return;
            if (!file.type.startsWith('image/')) {
                  alert('이미지 파일만 업로드할 수 있습니다.');
                  return;
            }
            if (file.size > 10 * 1024 * 1024) {
                  alert('사진은 10MB 이하만 업로드할 수 있습니다.');
                  return;
            }
            if (preview) {
                  URL.revokeObjectURL(preview);
            }
            setPreview(URL.createObjectURL(file));
      };

      // 2. 사진 등록
      const handleRegister = () => {
            if (!preview) {
                  alert('운동 사진을 선택해 주세요.');
                  return;
            }

            const newRecord: ExerciseRecord = {
                  id: Date.now(),
                  image: preview,
                  exerciseDate: form.exerciseDate,
                  title:form.title,
                  memo: form.memo
            };
            setRecords((prev) => [newRecord, ...prev]);
            setCurrentPage(1);

            setPreview('');
            
            setForm({
                  exerciseDate: new Date().toISOString().slice(0, 10),
                  title: '',
                  memo: ''
            });

            if (fileInputRef.current) {
                  fileInputRef.current.value = '';
            }
      };

      // 3. 업로드 취소
      const handleCancel = () => {
            if (preview) {
                  URL.revokeObjectURL(preview);
            }
            setPreview('');

            if (fileInputRef.current) {
                  fileInputRef.current.value = '';
            }
      };

      return (
            <section className={styles.section}>
                  <div className={styles.header}>
                        <div>
                              <h2 className={styles.title}>운동기록</h2>
                              <p className={styles.description}>
                                    나의 운동 순간들을 기록해 보세요.
                              </p>
                        </div>
                        <button
                              className={styles.uploadButton}
                              onClick={() => fileInputRef.current?.click()}
                        >
                              + 사진 추가
                        </button>
                  </div>

                  <div className={styles.summary}>
                        <span>총 운동 일수</span>
                        <strong>{records.length} 일</strong>
                  </div>

                  <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleFileChange}
                  />

                  {/* 운동 추가 */}
                  {preview && (
                        <div className={styles.uploadForm}>
                              <h3>운동 기록 추가</h3>

                              <img
                                    src={preview}
                                    alt="운동 사진 미리보기"
                                    className={styles.preview}
                              />

                              <div className={styles.formGroup}>
                                    <label>운동 날짜</label>
                                    <input
                                          type="date"
                                          value={form.exerciseDate}
                                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                                setForm({
                                                      ...form,
                                                      exerciseDate: e.target.value
                                                })
                                          }
                                    />
                              </div>

                              <div className={styles.formGroup}>
                                    <label>운동 제목</label>
                                    <input
                                          type="text"
                                          value={form.title}
                                          placeholder="예: Mango Fit. #1"
                                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                                setForm({
                                                      ...form,
                                                      title: e.target.value
                                                })
                                          }
                                    />
                              </div>

                              <div className={styles.formGroup}>
                                    <label>운동 메모</label>
                                    <textarea
                                          value={form.memo}
                                          placeholder="오늘의 운동 기록을 작성해 주세요."
                                          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                                                setForm({
                                                      ...form,
                                                      memo: e.target.value
                                                })
                                          }
                                    />
                              </div>

                              <div className={styles.formActions}>
                                    <button
                                          className={styles.cancelButton}
                                          onClick={handleCancel}
                                    >
                                          취소
                                    </button>

                                    <button
                                          className={styles.saveButton}
                                          onClick={handleRegister}
                                    >
                                          기록 등록
                                    </button>
                              </div>
                        </div>
                  )}

                  {/* 운동기록 갤러리 */}
                  <div className={styles.gallery}>
                        {records.length === 0 ? (
                              <div className={styles.empty}>
                                    <span className={styles.emptyIcon}>📷</span>
                                    <p>아직 등록된 운동 사진이 없습니다.</p>
                                    <span>
                                          첫 번째 운동 기록을 추가해 보세요.
                                    </span>
                              </div>
                        ) : (
                              <div className={styles.galleryGrid}>
                                    {visibleRecords.map((record) => (
                                          <div
                                                key={record.id}
                                                className={styles.galleryItem}
                                          >
                                                <img
                                                      src={record.image}
                                                      alt="운동 기록 사진"
                                                />
                                                <div className={styles.galleryInfo}>
                                                      <span className={styles.galleryDate}>
                                                            {record.exerciseDate}
                                                      </span>

                                                      {record.title && (
                                                            <strong className={styles.galleryTitle}>
                                                                  {record.title}
                                                            </strong>
                                                      )}

                                                      <p className={styles.galleryMemo}>
                                                            {record.memo || '메모 없음'}
                                                      </p>
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        )}

                        {/* 페이지네이션 */}
                        {totalPages >= 1 && (
                              <div className={styles.pagination}>
                                    <button
                                          className={styles.pageButton}
                                          disabled={currentPage === 1}
                                          onClick={() => setCurrentPage((prev) => prev - 1)}
                                    >
                                          이전
                                    </button>

                                    {Array.from(
                                          { length: totalPages },
                                          (_, index) => index + 1
                                    ).map((page) => (
                                          <button
                                                key={page}
                                                className={`${styles.pageNumber} ${
                                                      currentPage === page
                                                            ? styles.activePage
                                                            : ''
                                                }`}
                                                onClick={() => setCurrentPage(page)}
                                          >
                                                {page}
                                          </button>
                                    ))}

                                    <button
                                          className={styles.pageButton}
                                          disabled={currentPage === totalPages}
                                          onClick={() => setCurrentPage((prev) => prev + 1)}
                                    >
                                          다음
                                    </button>
                              </div>
                        )}
                  </div>
            </section>
      );
}