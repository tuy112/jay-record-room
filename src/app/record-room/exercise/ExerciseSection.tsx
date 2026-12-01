
import styles from './style.module.css';

export default function ExerciseSection() {
      
      return (
            <section className={styles.section}>
                  <div className={styles.header}>
                        <div>
                              <h2 className={styles.title}>운동기록</h2>
                              <p className={styles.description}>
                                    나의 운동 순간들을 기록해 보세요.
                              </p>
                        </div>
                        <button className={styles.uploadButton}>
                              + 사진 추가
                        </button>
                  </div>

                  <div className={styles.summary}>
                        <span>총 운동 일수</span>
                        <strong>0일</strong>
                  </div>

                  <div className={styles.gallery}>
                        <div className={styles.empty}>
                              <span className={styles.emptyIcon}>📷</span>
                              <p>아직 등록된 운동 사진이 없습니다.</p>
                              <span>
                                    첫 번째 운동 기록을 추가해 보세요.
                              </span>
                        </div>
                  </div>
            </section>
      );
}