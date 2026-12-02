import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getPublicRooms } from '../../api/publicApi';
import useDebounce from '../../hooks/useDebounce';
import { EMPTY_FILTERS, hasActiveFilters, validateRoomFilters } from '../../utils/roomFilters';
import PublicRoomFilters from '../../components/public/PublicRoomFilters';
import RoomCard from '../../components/public/RoomCard';
import PublicPagination from '../../components/public/PublicPagination';
import './Home.css';

const PAGE_LIMIT = 9;

const Home = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [{ rooms, meta, loading, error }, setState] = useState({
    rooms: [],
    meta: null,
    loading: true,
    error: '',
  });
  const roomsSectionRef = useRef(null);

  // Ô nhập đổi ngay (mượt), request chỉ gửi sau khi người dùng ngừng gõ 400ms
  const debouncedFilters = useDebounce(filters, 400);
  const filterErrors = useMemo(() => validateRoomFilters(filters), [filters]);
  const filtersActive = hasActiveFilters(filters);

  useEffect(() => {
    // Bộ lọc không hợp lệ thì không gọi API, lỗi đã hiện ở form
    if (Object.keys(validateRoomFilters(debouncedFilters)).length > 0) {
      setState((prev) => ({ ...prev, loading: false }));
      return undefined;
    }

    const controller = new AbortController();

    const loadRooms = async () => {
      setState((prev) => ({ ...prev, loading: true, error: '' }));
      try {
        const body = await getPublicRooms(
          { ...debouncedFilters, q: debouncedFilters.q.trim(), page, limit: PAGE_LIMIT },
          { signal: controller.signal }
        );
        setState({ rooms: body.data, meta: body.meta, loading: false, error: '' });
      } catch (err) {
        if (err.code === 'ERR_CANCELED') return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err.response?.data?.message || 'Không tải được danh sách phòng. Vui lòng thử lại.',
        }));
      }
    };

    loadRooms();
    return () => controller.abort();
  }, [debouncedFilters, page, reloadKey]);

  const handleFilterChange = useCallback((name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1); // đổi bộ lọc thì quay về trang đầu
  }, []);

  const handleReset = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage) => {
    setPage(nextPage);
    roomsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRetry = () => setReloadKey((key) => key + 1);

  const hasFilterErrors = Object.keys(filterErrors).length > 0;

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__inner">
          <div className="home-hero__copy">
            <p className="home-hero__eyebrow">
              <span aria-hidden="true" />
              Chỗ ở phù hợp · Khởi đầu mới
            </p>
            <h1>
              Tìm nơi ở.
              <br />
              <span>Bắt đầu mới.</span>
            </h1>
            <p className="home-hero__description">
              Khám phá phòng trọ còn trống, thông tin rõ ràng và kết nối với chủ trọ
              chỉ trong vài bước.
            </p>
            <a href="#rooms" className="home-hero__cta">
              Khám phá phòng <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="home-hero__art" aria-hidden="true">
            <div className="home-hero__art-frame">
              <span className="home-hero__art-word">Ở</span>
              <span className="home-hero__art-stamp">CHƯƠNG MỚI<br />BẮT ĐẦU TỪ ĐÂY</span>
              <span className="home-hero__art-number">01</span>
            </div>
          </div>

          <p className="home-hero__index" aria-hidden="true">ROOM FINDER / 01—03</p>
        </div>
      </section>

      <section id="rooms" ref={roomsSectionRef} className="home-rooms">
        <div className="home-rooms__heading">
          <div>
            <p className="home-rooms__eyebrow">BƯỚC 01 / KHÁM PHÁ</p>
            <h2>Phòng trống dành cho bạn</h2>
          </div>
          <p>Chọn một nơi khiến bạn thấy mình thuộc về.</p>
        </div>

        <PublicRoomFilters
          values={filters}
          errors={filterErrors}
          canReset={filtersActive}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        {loading && <p role="status">Đang tải danh sách phòng...</p>}

        {!loading && error && (
          <div role="alert" className="home-rooms__error">
            <p>{error}</p>
            <button type="button" onClick={handleRetry}>
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && !hasFilterErrors && rooms.length === 0 && (
          <p>{filtersActive ? 'Không có phòng nào phù hợp với bộ lọc.' : 'Hiện chưa có phòng trống nào.'}</p>
        )}

        {!loading && !error && !hasFilterErrors && rooms.length > 0 && (
          <>
            <p role="status">Tìm thấy {meta?.total ?? rooms.length} phòng</p>
            <div className="home-rooms__grid">
              {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
            <PublicPagination page={page} totalPages={meta?.totalPages} onChange={handlePageChange} />
          </>
        )}
      </section>
    </>
  );
};

export default Home;