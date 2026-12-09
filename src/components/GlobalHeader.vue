<template>
  <header ref="headerRef" class="global-header" :class="{ 'global-header--white': headerMode === 'light' }">
    <!-- Left: App Launcher + Logo + Title + Company Selector -->
    <div class="header-left">
      <button
        type="button"
        class="btn-icon-white"
        :class="{ 'btn-icon-white--active': activePanel === 'launcher' }"
        aria-label="Chuyển ứng dụng"
        title="Chuyển ứng dụng"
        @click="togglePanel('launcher')"
      >
        <img :src="icons.gridDots" width="24" height="24" alt="" class="header-svg" />
      </button>

      <a href="#overview" class="header-brand" @click.prevent="onBrandClick">
        <img :src="icons.logo" width="32" height="32" alt="Logo Sản xuất" class="header-logo" />
        <span class="header-app-name">Sản xuất</span>
      </a>

      <div class="header-company-wrap">
        <button
          type="button"
          class="header-company"
          title="Chọn nhà máy làm việc"
          @click="openCompanyModal"
        >
          <span class="header-company__label">{{ selectedCompany }}</span>
          <img :src="icons.chevronDown" width="16" height="16" alt="" class="header-svg" />
        </button>
      </div>
    </div>

    <!-- Right: AI Searchbox + Toolbar Icons + AVA + Settings + User Avatar -->
    <div class="header-right">
      <div class="header-search-wrap">
        <div class="header-ai-search" :class="{ 'header-ai-search--focused': searchFocused }">
          <img :src="icons.searchSpark" width="16" height="16" alt="" class="header-ai-search__icon" />
          <input
            ref="searchInputRef"
            type="text"
            class="header-ai-search__input"
            :value="searchQuery"
            placeholder="Tìm kiếm thông minh"
            @focus="onSearchFocus"
            @blur="handleSearchBlur"
            @input="onSearchInput"
            @keydown.enter="onSearchEnter"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="header-ai-search__clear"
            aria-label="Xóa tìm kiếm"
            @mousedown.prevent="clearSearch"
          >
            <TIcon name="x" :size="14" />
          </button>
          <span class="header-ai-badge" title="Trợ lý tìm kiếm AI">
            <span class="header-ai-badge__text">AI</span>
          </span>
        </div>

        <!-- Smart Search Popover (Empty suggestions + Typeahead results) -->
        <div v-if="searchFocused" class="dropdown-menu header-search-popover" @mousedown.prevent>
          <template v-if="!searchQuery.trim()">
            <div class="search-section">
              <div class="search-section__title">Top tìm kiếm</div>
              <div class="search-chip-row">
                <button
                  v-for="tag in topSearches"
                  :key="tag"
                  type="button"
                  class="search-tag"
                  @click="applySearchSuggestion(tag)"
                >
                  {{ tag }}
                </button>
              </div>
            </div>

            <div v-if="recentSearches.length" class="search-section">
              <div class="search-section__title">Tìm kiếm gần đây</div>
              <button
                v-for="rec in recentSearches"
                :key="rec"
                type="button"
                class="dropdown-item"
                @click="applySearchSuggestion(rec)"
              >
                <TIcon name="clock" :size="15" />
                <span>{{ rec }}</span>
              </button>
            </div>

            <div class="search-ai-card">
              <div class="search-ai-card__head">
                <img :src="avaSanXuat" width="18" height="18" alt="" class="search-ai-card__ava" />
                <span class="text-ai-primary search-pop-title">Gợi ý tìm kiếm chuyên sâu</span>
              </div>
              <button
                v-for="prompt in deepSearchSuggestions"
                :key="prompt.template"
                type="button"
                class="search-ai-item"
                @click="askAvaFromSearch(prompt.example)"
              >
                <div class="search-ai-item__tpl">{{ prompt.template }}</div>
                <div class="search-ai-item__ex">{{ prompt.example }}</div>
              </button>
            </div>
          </template>

          <template v-else>
            <div class="search-pop-head">
              <span class="text-ai-primary search-pop-title">
                {{ avaSearching ? 'AVA Sản xuất đang tìm kiếm' : 'Kết quả gợi ý AI' }}
              </span>
              <span v-if="searching || avaSearching" class="search-spinner" aria-label="Đang tìm"></span>
            </div>
            <template v-if="searchResults.length">
              <button
                v-for="item in searchResults"
                :key="item.label"
                type="button"
                class="dropdown-item"
                @click="pickSearchResult(item)"
              >
                <TIcon :name="item.icon" :size="16" />
                <span>{{ item.label }}</span>
              </button>
            </template>
            <div v-else-if="!searching && !avaSearching" class="search-empty">
              <span>Không có kết quả khớp trực tiếp.</span>
              <button
                type="button"
                class="search-ask-ava-btn"
                @click="askAvaFromSearch(searchQuery)"
              >
                <TIcon name="sparkles" :size="14" />
                <span>Hỏi AVA Sản xuất về "{{ searchQuery }}"</span>
              </button>
            </div>
          </template>
        </div>
      </div>

      <div class="header-tools">
        <div class="header-tool-group">
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'jobs' }"
            title="Tiến trình tải xuống"
            aria-label="Tiến trình tải xuống"
            @click="toggleAnchoredPanel($event, 'jobs', 330)"
          >
            <img :src="icons.progressDown" width="24" height="24" alt="" class="header-svg" />
          </button>
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'stock' }"
            title="Tra cứu tồn kho"
            aria-label="Tra cứu tồn kho"
            @click="togglePanel('stock')"
          >
            <img :src="icons.warehouse" width="24" height="24" alt="" class="header-svg" />
          </button>
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'reminders' }"
            title="Nhắc nhở tiến độ"
            aria-label="Nhắc nhở tiến độ"
            @click="toggleAnchoredPanel($event, 'reminders', 430)"
          >
            <img :src="icons.alarm" width="24" height="24" alt="" class="header-svg" />
          </button>
        </div>

        <span class="header-divider" aria-hidden="true"></span>

        <div class="header-tool-group">
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'ava' }"
            title="Trợ lý AI Sản xuất (AVA)"
            aria-label="Trợ lý AI Sản xuất"
            @click="togglePanel('ava')"
          >
            <span class="ava-badge">
              <img :src="avaSanXuat" width="24" height="24" alt="AVA Sản xuất" class="ava-badge__img" />
            </span>
          </button>
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'notifications' }"
            title="Thông báo"
            aria-label="Thông báo"
            @click="toggleAnchoredPanel($event, 'notifications', 390)"
          >
            <img :src="icons.bell" width="24" height="24" alt="" class="header-svg" :class="{ 'header-svg--dark-src': headerMode === 'color' }" />
            <span v-if="unreadCount > 0" class="header-badge">{{ unreadCount > 9 ? '9+' : unreadCount }}</span>
          </button>
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'help' }"
            title="Trợ giúp"
            aria-label="Trợ giúp"
            @click="toggleAnchoredPanel($event, 'help', 300)"
          >
            <img :src="icons.help" width="24" height="24" alt="" class="header-svg" :class="{ 'header-svg--dark-src': headerMode === 'color' }" />
          </button>
          <button
            type="button"
            class="btn-icon-white"
            :class="{ 'btn-icon-white--active': activePanel === 'more' }"
            title="Tiện ích mở rộng"
            aria-label="Tiện ích mở rộng"
            @click="toggleAnchoredPanel($event, 'more', 280)"
          >
            <img :src="icons.dotsCircle" width="24" height="24" alt="" class="header-svg" :class="{ 'header-svg--dark-src': headerMode === 'color' }" />
          </button>
          <button
            type="button"
            class="btn-icon-white"
            title="Thiết lập"
            aria-label="Thiết lập"
            @click="openSystemSetup"
          >
            <img :src="icons.settings" width="24" height="24" alt="" class="header-svg" :class="{ 'header-svg--dark-src': headerMode === 'color' }" />
          </button>
        </div>

        <button
          type="button"
          class="header-avatar-wrap"
          title="Nguyễn Minh Quang (Quản trị sản xuất)"
          aria-label="Tài khoản người dùng"
          @click="toggleAnchoredPanel($event, 'user', 310)"
        >
          <span class="header-avatar">
            <img :src="userAvatar" width="32" height="32" alt="Ảnh đại diện" class="header-avatar__img" />
          </span>
          <span v-if="profilePercent < 100" class="header-badge header-badge--avatar">2</span>
        </button>
      </div>
    </div>

    <!-- 1. Left App Launcher Drawer -->
    <Teleport to="body">
      <Transition name="mds-drawer-left">
        <div v-if="activePanel === 'launcher'" class="drawer-backdrop" @click.self="closePanel">
          <aside class="launcher-drawer" role="dialog" aria-modal="true" aria-label="Danh sách ứng dụng MISA AMIS">
          <div class="launcher-drawer__top">
            <button type="button" class="launcher-close-btn" aria-label="Đóng" @click="closePanel">
              <TIcon name="x" :size="16" />
            </button>
            <div class="launcher-search-box">
              <TIcon name="search" :size="16" />
              <input
                v-model="launcherQuery"
                type="text"
                class="launcher-search-input"
                placeholder="Tìm kiếm..."
              />
              <button
                v-if="launcherQuery"
                type="button"
                class="launcher-search-clear"
                aria-label="Xóa tìm kiếm"
                @click="launcherQuery = ''"
              >
                <TIcon name="x" :size="14" />
              </button>
            </div>
          </div>

          <div class="launcher-drawer__body">
            <section v-if="!launcherQuery.trim()" class="launcher-section">
              <div class="launcher-section__head">
                <h3 class="launcher-section__title">Gần đây</h3>
                <button
                  type="button"
                  class="launcher-market-link"
                  @click="pickApp({ label: 'Chợ ứng dụng MISA AMIS' })"
                >
                  <span>Chợ ứng dụng</span>
                  <TIcon name="chevron-right" :size="14" />
                </button>
              </div>
              <div class="launcher-recent-grid">
                <button
                  v-for="app in APP_LAUNCHER_RECENT"
                  :key="app.id"
                  type="button"
                  class="launcher-recent-tile"
                  :class="{ 'launcher-recent-tile--current': app.current }"
                  @click="pickApp(app)"
                >
                  <span class="launcher-app-icon" :class="`tone-badge--${app.tone}`">
                    <TIcon :name="app.icon" :size="20" />
                    <span v-if="app.badge" class="launcher-tile-badge">{{ app.badge }}</span>
                  </span>
                  <span class="launcher-recent-tile__name">{{ app.label }}</span>
                </button>
              </div>
            </section>

            <section
              v-for="group in filteredLauncherGroups"
              :key="group.title"
              class="launcher-section"
            >
              <div class="launcher-section__head">
                <h3 class="launcher-section__title">
                  <span>{{ group.title }}</span>
                  <span v-if="group.badge" class="launcher-group-badge">{{ group.badge }}</span>
                </h3>
              </div>
              <div class="launcher-app-grid">
                <button
                  v-for="app in group.items"
                  :key="app.id"
                  type="button"
                  class="launcher-app-btn"
                  :class="{ 'launcher-app-btn--current': app.current }"
                  @click="pickApp(app)"
                >
                  <span class="launcher-app-icon launcher-app-icon--sm" :class="`tone-badge--${app.tone}`">
                    <TIcon :name="app.icon" :size="16" />
                    <span v-if="app.badge" class="launcher-tile-badge">{{ app.badge }}</span>
                    <span v-if="app.locked" class="launcher-lock-badge" title="Chưa cấp quyền">
                      <TIcon name="lock" :size="10" />
                    </span>
                  </span>
                  <span class="launcher-app-btn__label">{{ app.label }}</span>
                </button>
              </div>
            </section>

            <div v-if="!filteredLauncherGroups.length" class="launcher-empty">
              Không tìm thấy ứng dụng phù hợp với "{{ launcherQuery }}".
            </div>
          </div>

          <div class="launcher-drawer__footer">
            <button
              type="button"
              class="btn-icon"
              title="Trang chủ Sản xuất"
              aria-label="Trang chủ Sản xuất"
              @click="onBrandClick"
            >
              <TIcon name="home" :size="18" />
            </button>
            <button
              type="button"
              class="btn-icon"
              title="Thiết lập hệ thống"
              aria-label="Thiết lập hệ thống"
              @click="openSystemSetup"
            >
              <TIcon name="settings" :size="18" />
            </button>
          </div>
        </aside>
      </div>
      </Transition>
    </Teleport>

    <!-- 2. Factory / Company Selector Modal (Chọn nhà máy làm việc) -->
    <Teleport to="body">
      <div v-if="activePanel === 'company'" class="dialog-overlay" @click.self="closePanel">
        <div class="dialog dialog--sm" role="dialog" aria-modal="true" aria-labelledby="factory-dialog-title">
          <div class="dialog__header">
            <h2 id="factory-dialog-title" class="h2">Chọn nhà máy làm việc</h2>
            <button type="button" class="btn-icon" aria-label="Đóng" @click="closePanel">
              <TIcon name="x" :size="20" />
            </button>
          </div>

          <div class="dialog__body">
            <label class="field-label" for="factory-search-input">Nhà máy làm việc</label>
            <div class="factory-search-wrap">
              <TIcon name="search" :size="16" />
              <input
                id="factory-search-input"
                v-model="factorySearch"
                type="text"
                class="factory-search-input"
                placeholder="Tìm theo mã hoặc tên nhà máy..."
              />
            </div>

            <div class="factory-table-wrap">
              <table class="factory-table">
                <thead>
                  <tr>
                    <th style="width: 110px">Mã nhà máy</th>
                    <th>Tên nhà máy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="f in filteredFactories"
                    :key="f.code"
                    class="factory-table__row"
                    :class="{ 'factory-table__row--selected': pendingFactory.code === f.code }"
                    @click="pendingFactory = f"
                  >
                    <td class="tnum">{{ f.code }}</td>
                    <td>
                      <div class="factory-name-cell">
                        <span>{{ f.name }}</span>
                        <TIcon v-if="pendingFactory.code === f.code" name="check" :size="16" class="menu-check" />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="dialog__footer">
            <button type="button" class="btn btn--neutral" @click="closePanel">Hủy</button>
            <button type="button" class="btn btn--primary" @click="confirmFactory">Đồng ý</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 3. Stock Lookup Modal (Tra cứu tồn kho) -->
    <Teleport to="body">
      <div v-if="activePanel === 'stock'" class="dialog-overlay" @click.self="closePanel">
        <div class="dialog dialog--lg" role="dialog" aria-modal="true" aria-labelledby="stock-dialog-title">
          <div class="dialog__header">
            <div class="stock-head-left">
              <h2 id="stock-dialog-title" class="h2">Tra cứu tồn kho</h2>
              <span class="stock-source-badge">Nguồn lấy tồn kho: <strong>AMIS Kho hàng</strong></span>
            </div>
            <div class="stock-head-actions">
              <button
                type="button"
                class="btn btn--text-brand"
                @click="emit('toast', 'Mở tài liệu hướng dẫn Tra cứu tồn kho')"
              >
                <TIcon name="book" :size="15" />
                <span>Hướng dẫn</span>
              </button>
              <button
                type="button"
                class="btn btn--neutral"
                @click="emit('toast', `Đã xuất ${filteredStock.length} dòng tồn kho ra tệp Excel`)"
              >
                <TIcon name="download" :size="15" />
                <span>Xuất Excel</span>
              </button>
              <button
                type="button"
                class="btn btn--primary"
                @click="syncStock"
              >
                <TIcon name="refresh" :size="15" />
                <span>Đồng bộ tồn kho</span>
              </button>
              <button type="button" class="btn-icon" aria-label="Đóng" @click="closePanel">
                <TIcon name="x" :size="20" />
              </button>
            </div>
          </div>

          <div class="dialog__body">
            <div class="stock-filters">
              <div class="stock-filter-input">
                <TIcon name="search" :size="15" />
                <input
                  v-model="stockSearch"
                  type="text"
                  placeholder="Tìm mã hoặc tên vật tư hàng hóa..."
                />
              </div>

              <label class="stock-select-wrap">
                <span>Kho:</span>
                <select v-model="stockWarehouse" class="stock-select">
                  <option value="all">Tất cả kho</option>
                  <option value="Kho Thành phẩm">Kho Thành phẩm</option>
                  <option value="Kho Nguyên vật liệu">Kho Nguyên vật liệu</option>
                  <option value="Kho Bán thành phẩm">Kho Bán thành phẩm</option>
                </select>
              </label>

              <label class="stock-select-wrap">
                <span>Tồn kho theo:</span>
                <select v-model="stockNature" class="stock-select">
                  <option value="all">Tất cả tính chất</option>
                  <option value="Thành phẩm">Thành phẩm</option>
                  <option value="Bán thành phẩm">Bán thành phẩm</option>
                  <option value="Nguyên vật liệu">Nguyên vật liệu</option>
                  <option value="Vật tư phụ">Vật tư phụ</option>
                </select>
              </label>

              <label class="stock-checkbox">
                <input v-model="showByWarehouse" type="checkbox" />
                <span>Hiển thị SL tồn theo từng kho</span>
              </label>

              <label class="stock-checkbox">
                <input v-model="onlyInStock" type="checkbox" />
                <span>Chỉ hiển thị VTHH còn tồn</span>
              </label>
            </div>

            <div class="stock-table-wrap">
              <table class="factory-table">
                <thead>
                  <tr>
                    <th style="width: 130px">Mã VTHH</th>
                    <th>Tên vật tư hàng hóa</th>
                    <th style="width: 130px">Tính chất</th>
                    <th style="width: 75px">ĐVT</th>
                    <th style="width: 150px">Nhóm VTHH</th>
                    <th v-if="showByWarehouse" style="width: 150px">Kho</th>
                    <th style="width: 110px; text-align: right">Số lượng tồn</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in filteredStock" :key="row.code" class="factory-table__row">
                    <td class="tnum stock-code">{{ row.code }}</td>
                    <td>{{ row.name }}</td>
                    <td>{{ row.nature }}</td>
                    <td>{{ row.unit }}</td>
                    <td>{{ row.group }}</td>
                    <td v-if="showByWarehouse">{{ row.warehouse }}</td>
                    <td class="tnum" style="text-align: right; font-weight: 600">
                      <span :class="{ 'stock-zero': row.qty === 0 }">{{ fmtNum(row.qty) }}</span>
                    </td>
                  </tr>
                  <tr v-if="!filteredStock.length">
                    <td :colspan="showByWarehouse ? 7 : 6" class="stock-empty">
                      Không có vật tư hàng hóa nào phù hợp bộ lọc.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="dialog__footer stock-footer">
            <span class="stock-total">Tổng số: <strong class="tnum">{{ filteredStock.length }}</strong> (đồng bộ lúc {{ stockSyncTime }})</span>
            <button type="button" class="btn btn--neutral" @click="closePanel">Đóng</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 4. AVA AI Right-side Drawer -->
    <Teleport to="body">
      <Transition name="mds-drawer-right">
        <div v-if="activePanel === 'ava'" class="drawer-backdrop drawer-backdrop--right" @click.self="closePanel">
          <aside class="ava-drawer" role="dialog" aria-modal="true" aria-label="Trợ lý số AVA Sản xuất">
          <div class="ava-drawer__head">
            <div class="ava-drawer__head-left">
              <button
                type="button"
                class="btn-icon btn-icon--sm"
                :title="avaView === 'chat' ? 'Danh sách hội thoại' : 'Quay lại chat'"
                @click="avaView = avaView === 'chat' ? 'list' : 'chat'"
              >
                <TIcon name="chevron-left" :size="18" />
              </button>
              <img :src="avaSanXuat" width="24" height="24" alt="" class="ava-head-img" />
              <div class="ava-head-titles">
                <div class="ava-head-title">{{ activeAvaAgent }}</div>
                <div class="ava-head-sub">Tự động hóa quản lý sản xuất</div>
              </div>
            </div>
            <div class="ava-drawer__head-actions">
              <button type="button" class="btn-icon btn-icon--sm" title="Cuộc trò chuyện mới" @click="resetAvaChat">
                <TIcon name="plus" :size="17" />
              </button>
              <button type="button" class="btn-icon btn-icon--sm" aria-label="Đóng" @click="closePanel">
                <TIcon name="x" :size="18" />
              </button>
            </div>
          </div>

          <!-- Conversation List View -->
          <div v-if="avaView === 'list'" class="ava-drawer__body">
            <div class="ava-tabs">
              <button
                v-for="t in ['Hội thoại', 'Agentwork', 'Ưa thích', 'Khác']"
                :key="t"
                type="button"
                class="ava-tab"
                :class="{ 'ava-tab--active': avaListTab === t }"
                @click="avaListTab = t"
              >
                {{ t }}
              </button>
            </div>

            <div class="ava-agent-list">
              <button
                v-for="ag in avaAgents"
                :key="ag.name"
                type="button"
                class="ava-agent-row"
                :class="{ 'ava-agent-row--active': activeAvaAgent === ag.name }"
                @click="selectAvaAgent(ag.name)"
              >
                <span class="ava-agent-row__dot"><TIcon name="sparkles" :size="15" /></span>
                <div class="ava-agent-row__info">
                  <div class="ava-agent-row__name">{{ ag.name }}</div>
                  <div class="ava-agent-row__desc">{{ ag.desc }}</div>
                </div>
              </button>
            </div>

            <div class="ava-mentions">
              <div class="ava-mentions__title">Gợi ý lệnh nhanh</div>
              <button
                v-for="m in ['@misaava phân tích tiến độ LSX tuần này', '@amisoneai nghiên cứu định mức NVL', '@amissupport hỗ trợ lập kế hoạch']"
                :key="m"
                type="button"
                class="ava-mention-chip"
                @click="sendAvaPrompt(m)"
              >
                {{ m }}
              </button>
            </div>
          </div>

          <!-- Active Chat View -->
          <template v-else>
            <div ref="avaBodyRef" class="ava-drawer__body">
              <div class="ava-welcome">
                <img :src="avaSanXuat" width="44" height="44" alt="AVA" class="ava-welcome__img" />
                <div class="ava-welcome__title">Xin chào anh Quang. Em có thể giúp gì cho anh?</div>
              </div>

              <div class="ava-chips">
                <button
                  v-for="chip in avaPromptChips"
                  :key="chip"
                  type="button"
                  class="ava-chip"
                  @click="sendAvaPrompt(chip)"
                >
                  {{ chip }}
                </button>
              </div>

              <div class="ava-messages">
                <div
                  v-for="(msg, idx) in avaMessages"
                  :key="idx"
                  class="ava-msg"
                  :class="`ava-msg--${msg.role}`"
                >
                  <div class="ava-msg__bubble">{{ msg.text }}</div>
                </div>
              </div>
            </div>

            <form class="ava-composer" @submit.prevent="submitAvaInput">
              <input
                v-model="avaInput"
                type="text"
                class="ava-composer__input"
                placeholder="Hỏi tôi bất cứ điều gì..."
              />
              <button
                type="submit"
                class="btn btn--primary ava-composer__send"
                :disabled="!avaInput.trim()"
                aria-label="Gửi"
              >
                <TIcon name="send" :size="15" />
              </button>
            </form>
          </template>
        </aside>
      </div>
      </Transition>
    </Teleport>

    <!-- 5. Anchored Popovers (Jobs / Reminders / Notifications / Help / More / SettingsMenu / User) -->
    <Teleport to="body">
      <Transition name="mds-pop">
        <div
          v-if="isAnchoredPanelOpen"
          ref="popoverRef"
          class="header-popover"
          :class="{
            'header-popover--reminders': activePanel === 'reminders',
            'header-popover--notifications': activePanel === 'notifications',
          }"
          :style="popoverStyle"
        >
        <!-- A. Tiến trình tải xuống (Sử dụng) -->
        <template v-if="activePanel === 'jobs'">
          <div class="pop-head">
            <h3 class="h3">Sử dụng</h3>
            <button type="button" class="btn-icon btn-icon--sm" aria-label="Đóng" @click="closePanel">
              <TIcon name="x" :size="16" />
            </button>
          </div>
          <div class="pop-info-banner">
            <TIcon name="info-circle" :size="16" />
            <span>Đường dẫn tải tệp sẽ hết hạn sau 3 ngày làm việc.</span>
          </div>
          <div class="pop-jobs-list">
            <div class="pop-job-item">
              <div class="pop-job-item__main">
                <div class="pop-job-item__name">BaoCao_SanLuong_NamNay.xlsx</div>
                <div class="pop-job-item__meta">Hoàn tất • Hết hạn sau 3 ngày</div>
              </div>
              <button
                type="button"
                class="btn btn--text-brand"
                @click="emit('toast', 'Đang tải tệp BaoCao_SanLuong_NamNay.xlsx')"
              >
                Tải về
              </button>
            </div>
          </div>
        </template>

        <!-- B. Nhắc nhở tiến độ -->
        <template v-else-if="activePanel === 'reminders'">
          <div class="rem-head">
            <div class="rem-head__left">
              <img :src="avaSanXuat" width="28" height="28" alt="" class="rem-ava" />
              <div>
                <div class="rem-title">{{ todayLabel }}</div>
                <div class="rem-sub">
                  <span>Số liệu tính đến {{ reminderTime }}</span>
                  <button
                    type="button"
                    class="rem-refresh"
                    title="Làm mới số liệu nhắc nhở"
                    @click="refreshReminders"
                  >
                    <TIcon name="refresh" :size="13" />
                  </button>
                </div>
              </div>
            </div>
            <button type="button" class="btn-icon btn-icon--sm" aria-label="Đóng" @click="closePanel">
              <TIcon name="x" :size="16" />
            </button>
          </div>

          <div class="rem-section">
            <div class="rem-section__label">Đơn đặt hàng</div>
            <div class="rem-grid-3">
              <button
                v-for="card in REMINDER_SUMMARY.orders"
                :key="card.id"
                type="button"
                class="rem-card"
                @click="pickReminder(card.label, card.count)"
              >
                <div class="rem-card__count tnum" :class="`rem-count--${card.tone}`">{{ fmtNum(card.count) }}</div>
                <div class="rem-card__label">{{ card.label }}</div>
              </button>
            </div>
          </div>

          <div class="rem-section">
            <div class="rem-section__label">Lệnh sản xuất</div>
            <div class="rem-unstarted">
              <div class="rem-unstarted__title">Chưa sản xuất</div>
              <div class="rem-unstarted__row">
                <button
                  v-for="u in REMINDER_SUMMARY.unstarted"
                  :key="u.id"
                  type="button"
                  class="rem-mini"
                  @click="pickReminder(`Chưa sản xuất — ${u.label}`, u.count)"
                >
                  <span class="rem-mini__val tnum">{{ fmtNum(u.count) }}</span>
                  <span class="rem-mini__lbl">{{ u.label }}</span>
                </button>
              </div>
            </div>

            <div class="rem-grid-2">
              <button
                v-for="a in REMINDER_SUMMARY.productionAlerts"
                :key="a.id"
                type="button"
                class="rem-card rem-card--row"
                @click="pickReminder(a.label, a.count)"
              >
                <span class="rem-card__label">{{ a.label }}</span>
                <span class="rem-card__count rem-card__count--sm tnum" :class="`rem-count--${a.tone}`">{{ fmtNum(a.count) }}</span>
              </button>
            </div>
          </div>

          <div class="rem-footer">
            <button
              type="button"
              class="btn btn--text-brand"
              @click="openSystemSetup"
            >
              <TIcon name="settings" :size="15" />
              <span>Thiết lập nhắc nhở</span>
            </button>
          </div>
        </template>

        <!-- C. Thông báo -->
        <template v-else-if="activePanel === 'notifications'">
          <div class="pop-head">
            <h3 class="h3">Thông báo</h3>
            <div class="pop-head-actions">
              <button
                type="button"
                class="btn-icon btn-icon--sm"
                title="Đánh dấu tất cả đã đọc"
                @click="markAllNotificationsRead"
              >
                <TIcon name="checks" :size="16" />
              </button>
              <button
                type="button"
                class="btn-icon btn-icon--sm"
                title="Thiết lập thông báo"
                @click="openSystemSetup"
              >
                <TIcon name="settings" :size="16" />
              </button>
            </div>
          </div>

          <div class="notif-tabs">
            <button
              v-for="tab in NOTIF_TABS"
              :key="tab.id"
              type="button"
              class="notif-tab"
              :class="{ 'notif-tab--active': notifTab === tab.id }"
              @click="notifTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <div class="notif-list">
            <button
              v-for="n in filteredNotifications"
              :key="n.id"
              type="button"
              class="notif-item"
              :class="{ 'notif-item--unread': n.unread }"
              @click="openNotification(n)"
            >
              <div class="notif-item__title">{{ n.title }}</div>
              <div class="notif-item__detail">{{ n.detail }}</div>
              <div class="notif-item__time">{{ n.time }}</div>
            </button>
            <div v-if="!filteredNotifications.length" class="search-empty">
              Không có thông báo trong mục này.
            </div>
          </div>

          <div class="notif-footer">Phiên bản 24.1.0.3</div>
        </template>

        <!-- D. Trợ giúp (?) -->
        <template v-else-if="activePanel === 'help'">
          <div class="pop-menu-title">Trợ giúp</div>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở tài liệu Hướng dẫn sử dụng (F1)')"
          >
            <TIcon name="book" :size="16" />
            <span>Hướng dẫn sử dụng (F1)</span>
          </button>
          <div class="dropdown-item help-shortcut-row">
            <TIcon name="list-check" :size="16" />
            <span>
              Phím tắt màn hình
              <button type="button" class="inline-link" @click="openShortcuts('list')">danh sách</button>
              và
              <button type="button" class="inline-link" @click="openShortcuts('detail')">chi tiết</button>
            </span>
          </div>

          <div class="dropdown-sep"></div>
          <div class="pop-menu-sub">Kênh hỗ trợ</div>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Đang kết nối kênh Chat trực tuyến với hỗ trợ viên MISA')"
          >
            <TIcon name="message-circle" :size="16" />
            <span>Chat trực tuyến</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="openAvaFromHelp"
          >
            <img :src="avaSanXuat" width="16" height="16" alt="" class="help-ava-icon" />
            <span>Chat với AVA</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở Cộng đồng MISA AMIS')"
          >
            <TIcon name="users" :size="16" />
            <span>Cộng đồng MISA</span>
          </button>

          <div class="dropdown-sep"></div>
          <div class="pop-menu-sub">Đào tạo</div>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở danh sách Video hướng dẫn nghiệp vụ Sản xuất')"
          >
            <TIcon name="video" :size="16" />
            <span>Hướng dẫn qua video</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở Kho tri thức nghiệp vụ AMIS Sản xuất')"
          >
            <TIcon name="book" :size="16" />
            <span>Kho tri thức nghiệp vụ</span>
          </button>
        </template>

        <!-- E. Tiện ích mở rộng (...) -->
        <template v-else-if="activePanel === 'more'">
          <button
            v-for="item in MORE_MENU_ITEMS"
            :key="item.label"
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast(item.toast)"
          >
            <TIcon :name="item.icon" :size="16" />
            <span>{{ item.label }}</span>
          </button>
        </template>

        <!-- F. Tài khoản người dùng -->
        <template v-else-if="activePanel === 'user'">
          <div class="user-pop-head">
            <img :src="userAvatar" width="44" height="44" alt="" class="user-pop-avatar" />
            <div class="user-pop-info">
              <div class="user-pop-name">Nguyễn Minh Quang</div>
              <div class="user-pop-email">nguyengiaminhquang@gmail.com</div>
            </div>
          </div>

          <div class="user-profile-box">
            <div class="user-profile-box__title">Đã cập nhật {{ profilePercent }}% thông tin</div>
            <div class="user-profile-segments" aria-hidden="true">
              <span
                v-for="seg in 10"
                :key="seg"
                class="user-profile-seg"
                :class="{ 'user-profile-seg--filled': seg <= profilePercent / 10 }"
              ></span>
            </div>
            <div class="user-profile-box__desc">
              Hoàn thiện hồ sơ của bạn để bảo vệ tài khoản và trải nghiệm tốt hơn.
            </div>
            <button
              type="button"
              class="inline-link"
              @click="completeProfileStep"
            >
              Cập nhật ngay
            </button>
          </div>

          <button type="button" class="dropdown-item user-company-btn" @click="openCompanyModal">
            <TIcon name="factory" :size="16" />
            <span class="user-company-btn__text">{{ selectedCompany }}</span>
            <TIcon name="chevron-right" :size="15" />
          </button>

          <div class="dropdown-sep"></div>

          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở hộp thoại Đổi mật khẩu')"
          >
            <TIcon name="key" :size="16" />
            <span>Đổi mật khẩu</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở trang Thiết lập tài khoản')"
          >
            <TIcon name="user" :size="16" />
            <span>Thiết lập tài khoản</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="triggerMenuToast('Mở trang Thiết lập bảo mật')"
          >
            <TIcon name="shield-check" :size="16" />
            <span>Thiết lập bảo mật</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="openDisplaySettings"
          >
            <TIcon name="palette" :size="16" />
            <span>Thiết lập màu sắc và hiển thị</span>
          </button>
          <button
            type="button"
            class="dropdown-item"
            @click="toggleLanguage"
          >
            <TIcon name="world" :size="16" />
            <span>Ngôn ngữ: <strong>{{ language }}</strong></span>
          </button>

          <div class="dropdown-sep"></div>

          <button
            type="button"
            class="dropdown-item user-logout-btn"
            @click="triggerMenuToast('Đã ghi nhận yêu cầu Đăng xuất tài khoản')"
          >
            <TIcon name="logout" :size="16" />
            <span>Đăng xuất</span>
          </button>
        </template>
      </div>
      </Transition>
    </Teleport>

    <!-- 6. Shortcuts Guide Modal -->
    <Teleport to="body">
      <div v-if="shortcutsKind" class="dialog-overlay" @click.self="shortcutsKind = ''">
        <div class="dialog dialog--sm" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
          <div class="dialog__header">
            <h2 id="shortcuts-title" class="h2">
              Phím tắt màn hình {{ shortcutsKind === 'list' ? 'danh sách' : 'chi tiết' }}
            </h2>
            <button type="button" class="btn-icon" aria-label="Đóng" @click="shortcutsKind = ''">
              <TIcon name="x" :size="20" />
            </button>
          </div>
          <div class="dialog__body">
            <div class="shortcut-list">
              <div v-for="sc in shortcutItems" :key="sc.keys" class="shortcut-row">
                <span class="shortcut-desc">{{ sc.desc }}</span>
                <kbd class="shortcut-kbd">{{ sc.keys }}</kbd>
              </div>
            </div>
          </div>
          <div class="dialog__footer">
            <button type="button" class="btn btn--primary" @click="shortcutsKind = ''">Đóng</button>
          </div>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import TIcon from './TIcon.vue'
import { fmtNum } from '../utils/number'
import {
  APP_LAUNCHER_RECENT,
  APP_LAUNCHER_GROUPS,
  FACTORY_OPTIONS,
  STOCK_LOOKUP_ITEMS,
  REMINDER_SUMMARY,
  HEADER_NOTIFICATIONS,
} from '../data/overviewData'

// Colored header assets (node 6686:10314)
import iconGridDotsColor from '../assets/figma/icon-grid-dots.svg'
import logoSanXuatColor from '../assets/figma/logo-sanxuat.svg'
import iconChevronDownColor from '../assets/figma/icon-chevron-down.svg'
import iconSearchSparkColor from '../assets/figma/icon-search-spark.svg'
import iconProgressDownColor from '../assets/figma/icon-progress-down.svg'
import iconWarehouseColor from '../assets/figma/icon-warehouse.svg'
import iconAlarmColor from '../assets/figma/icon-alarm.svg'
import iconBellColor from '../assets/figma/icon-bell.svg'
import iconHelpColor from '../assets/figma/icon-help.svg'
import iconDotsCircleColor from '../assets/figma/icon-dots-circle.svg'
import iconSettingsColor from '../assets/figma/icon-settings.svg'

// White header assets (node 9526:8777)
import iconGridDotsLight from '../assets/figma/light/icon-grid-dots.svg'
import logoSanXuatLight from '../assets/figma/light/logo-sanxuat.svg'
import iconChevronDownLight from '../assets/figma/light/icon-chevron-down.svg'
import iconSearchSparkLight from '../assets/figma/light/icon-search-spark.svg'
import iconProgressDownLight from '../assets/figma/light/icon-progress-down.svg'
import iconWarehouseLight from '../assets/figma/light/icon-warehouse.svg'
import iconAlarmLight from '../assets/figma/light/icon-alarm.svg'
import iconBellLight from '../assets/figma/light/icon-bell.svg'
import iconHelpLight from '../assets/figma/light/icon-help.svg'
import iconDotsCircleLight from '../assets/figma/light/icon-dots-circle.svg'
import iconSettingsLight from '../assets/figma/light/icon-settings.svg'

import avaSanXuat from '../assets/figma/ava-sanxuat.png'
import userAvatar from '../assets/figma/user-avatar.png'

const props = defineProps({
  headerMode: { type: String, default: 'color' },
})

const emit = defineEmits(['open-settings', 'open-setup', 'go-home', 'toast'])

const headerRef = ref(null)
const popoverRef = ref(null)
const searchInputRef = ref(null)
const avaBodyRef = ref(null)

const icons = computed(() => {
  if (props.headerMode === 'light') {
    return {
      gridDots: iconGridDotsLight,
      logo: logoSanXuatLight,
      chevronDown: iconChevronDownLight,
      searchSpark: iconSearchSparkLight,
      progressDown: iconProgressDownLight,
      warehouse: iconWarehouseLight,
      alarm: iconAlarmLight,
      bell: iconBellLight,
      help: iconHelpLight,
      dotsCircle: iconDotsCircleLight,
      settings: iconSettingsLight,
    }
  }
  return {
    gridDots: iconGridDotsColor,
    logo: logoSanXuatColor,
    chevronDown: iconChevronDownColor,
    searchSpark: iconSearchSparkColor,
    progressDown: iconProgressDownColor,
    warehouse: iconWarehouseColor,
    alarm: iconAlarmColor,
    bell: iconBellColor,
    help: iconHelpColor,
    dotsCircle: iconDotsCircleColor,
    settings: iconSettingsColor,
  }
})

// Single active panel state prevents overlapping drawers/popovers
const activePanel = ref(null)
const popoverPos = ref({ top: 52, left: 16, width: 320 })

const ANCHORED_PANELS = new Set(['jobs', 'reminders', 'notifications', 'help', 'more', 'user'])
const isAnchoredPanelOpen = computed(() => ANCHORED_PANELS.has(activePanel.value))

const popoverStyle = computed(() => ({
  top: `${popoverPos.value.top}px`,
  left: `${popoverPos.value.left}px`,
  width: `${popoverPos.value.width}px`,
}))

function closePanel() {
  activePanel.value = null
}

function togglePanel(name) {
  activePanel.value = activePanel.value === name ? null : name
}

function toggleAnchoredPanel(e, name, panelWidth) {
  if (activePanel.value === name) {
    activePanel.value = null
    return
  }
  const rect = e.currentTarget.getBoundingClientRect()
  const maxLeft = Math.max(12, window.innerWidth - panelWidth - 12)
  const desiredLeft = Math.min(maxLeft, Math.max(12, rect.right - panelWidth))
  popoverPos.value = {
    top: rect.bottom + 6,
    left: desiredLeft,
    width: panelWidth,
  }
  activePanel.value = name
}

function onBrandClick() {
  closePanel()
  emit('go-home')
}

// ── 1. App Launcher ──
const launcherQuery = ref('')
const filteredLauncherGroups = computed(() => {
  const q = launcherQuery.value.trim().toLowerCase()
  if (!q) return APP_LAUNCHER_GROUPS
  return APP_LAUNCHER_GROUPS
    .map(g => ({
      ...g,
      items: g.items.filter(it => it.label.toLowerCase().includes(q)),
    }))
    .filter(g => g.items.length > 0)
})

function pickApp(app) {
  closePanel()
  if (app.id === 'production') {
    emit('go-home')
    return
  }
  if (app.locked) {
    emit('toast', `Ứng dụng "${app.label}" chưa được cấp quyền trong gói dùng thử`)
    return
  }
  emit('toast', `Đang mở ứng dụng: ${app.label}`)
}

// ── 2. Company / Factory Selector ──
const selectedCompany = ref(FACTORY_OPTIONS[0].name)
const pendingFactory = ref(FACTORY_OPTIONS[0])
const factorySearch = ref('')

const filteredFactories = computed(() => {
  const q = factorySearch.value.trim().toLowerCase()
  if (!q) return FACTORY_OPTIONS
  return FACTORY_OPTIONS.filter(
    f => f.code.toLowerCase().includes(q) || f.name.toLowerCase().includes(q)
  )
})

function openCompanyModal() {
  factorySearch.value = ''
  pendingFactory.value = FACTORY_OPTIONS.find(f => f.name === selectedCompany.value) || FACTORY_OPTIONS[0]
  activePanel.value = 'company'
}

function confirmFactory() {
  selectedCompany.value = pendingFactory.value.name
  closePanel()
  emit('toast', `Đã chuyển đơn vị làm việc sang ${pendingFactory.value.name}`)
}

// ── 3. Smart Search ──
const searchQuery = ref('')
const searchFocused = ref(false)
const searching = ref(false)
const avaSearching = ref(false)
let searchTimer = null

const topSearches = ['LSX-2026-08', 'Ống nhựa PVC 90', 'DDH-0412']
const recentSearches = ref(['Thông số sản phẩm'])
const deepSearchSuggestions = [
  {
    template: 'Lệnh sản xuất [Sản phẩm] tại [Nhà máy] trong [Thời gian]',
    example: 'Lệnh sản xuất Ống nhựa PVC 90 tại Nhà máy Miền Bắc trong tháng này',
  },
  {
    template: 'Báo cáo [Tên báo cáo] của [Nhà máy] trong [Thời gian]',
    example: 'Báo cáo Tiến độ thực hiện lệnh sản xuất của Nhà máy Hà Nội trong tháng này',
  },
  {
    template: 'Hướng dẫn [Tóm tắt việc cần làm]',
    example: 'Hướng dẫn lập kế hoạch sản xuất và lệnh sản xuất',
  },
]

const searchableItems = [
  { label: 'Lệnh sản xuất theo trạng thái', icon: 'chart-bar' },
  { label: 'Top 10 SP có sản lượng cao nhất', icon: 'trending-up' },
  { label: 'Hàng hóa sắp hết hạn trong 5 ngày', icon: 'package' },
  { label: 'Hàng hóa quá hạn sử dụng', icon: 'clipboard-check' },
  { label: 'Ống nhựa PVC 90', icon: 'cylinder' },
  { label: 'Khớp nối ren 25', icon: 'nut' },
  { label: 'Yêu cầu mua nguyên vật liệu', icon: 'file-text' },
  { label: 'Định mức nguyên vật liệu (BOM)', icon: 'list-check' },
]

const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  return searchableItems.filter(it => it.label.toLowerCase().includes(q))
})

function onSearchFocus() {
  closePanel()
  searchFocused.value = true
}

function onSearchInput(e) {
  searchQuery.value = e.target.value
  searching.value = true
  avaSearching.value = false
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    searching.value = false
  }, 200)
}

function recordRecentSearch(term) {
  const clean = term.trim()
  if (!clean) return
  recentSearches.value = [clean, ...recentSearches.value.filter(x => x !== clean)].slice(0, 4)
}

function onSearchEnter(e) {
  if (e.isComposing || e.keyCode === 229) return
  const q = searchQuery.value.trim()
  if (!q) return
  recordRecentSearch(q)
  if (searchResults.value.length) {
    pickSearchResult(searchResults.value[0])
    return
  }
  avaSearching.value = true
  setTimeout(() => {
    avaSearching.value = false
    askAvaFromSearch(q)
  }, 450)
}

function applySearchSuggestion(text) {
  searchQuery.value = text
  searching.value = false
  recordRecentSearch(text)
  searchInputRef.value?.focus()
}

function askAvaFromSearch(prompt) {
  searchFocused.value = false
  avaView.value = 'chat'
  activePanel.value = 'ava'
  sendAvaPrompt(prompt)
}

function clearSearch() {
  searchQuery.value = ''
  searching.value = false
  avaSearching.value = false
}

function handleSearchBlur() {
  setTimeout(() => {
    searchFocused.value = false
  }, 150)
}

function pickSearchResult(item) {
  recordRecentSearch(item.label)
  searchFocused.value = false
  emit('toast', `Đang mở: ${item.label}`)
}

// ── 4. Stock Lookup ──
const stockSearch = ref('')
const stockWarehouse = ref('all')
const stockNature = ref('all')
const showByWarehouse = ref(true)
const onlyInStock = ref(false)
const stockSyncTime = ref(formatClockNow())

function formatClockNow() {
  const d = new Date()
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

const filteredStock = computed(() => {
  const q = stockSearch.value.trim().toLowerCase()
  return STOCK_LOOKUP_ITEMS.filter(row => {
    if (stockWarehouse.value !== 'all' && row.warehouse !== stockWarehouse.value) return false
    if (stockNature.value !== 'all' && row.nature !== stockNature.value) return false
    if (onlyInStock.value && row.qty <= 0) return false
    if (q && !row.code.toLowerCase().includes(q) && !row.name.toLowerCase().includes(q)) return false
    return true
  })
})

function syncStock() {
  stockSyncTime.value = formatClockNow()
  emit('toast', 'Đã đồng bộ số liệu tồn kho mới nhất từ AMIS Kho hàng')
}

// ── 5. Reminders ──
const reminderTime = ref(formatClockNow())
const todayLabel = computed(() => {
  const d = new Date()
  const weekdays = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7']
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `Hôm nay, ${weekdays[d.getDay()]} ngày ${dd}/${mm}`
})

function refreshReminders() {
  reminderTime.value = formatClockNow()
  emit('toast', 'Đã cập nhật số liệu nhắc nhở sản xuất')
}

function pickReminder(label, count) {
  closePanel()
  emit('toast', `Mở danh sách "${label}" (${fmtNum(count)} mục)`)
}

// ── 6. AVA AI Drawer ──
const avaView = ref('chat')
const avaListTab = ref('Hội thoại')
const activeAvaAgent = ref('AVA Sản xuất')
const avaInput = ref('')
const avaPromptChips = [
  'Tạo đơn đặt hàng',
  'Tìm báo cáo',
  'Tạo quy trình sản xuất',
  'Tạo LSX 1 sản phẩm',
]
const avaAgents = [
  { name: 'AVA Sản xuất', desc: 'Tự động hóa lập kế hoạch, LSX và theo dõi tiến độ' },
  { name: 'AVA Kho hàng', desc: 'Kiểm tra tồn kho NVL, đề nghị xuất nhập vật tư' },
  { name: 'AVA Kế toán', desc: 'Tra cứu giá thành kế hoạch và đối chiếu chứng từ' },
  { name: 'AMIS Chat', desc: 'Trao đổi nhanh với tổ sản xuất và điều phối viên' },
  { name: 'AMIS OneAI', desc: 'Tổng hợp báo cáo và phân tích dữ liệu đa phân hệ' },
]
const avaMessages = ref([])

function selectAvaAgent(name) {
  activeAvaAgent.value = name
  avaView.value = 'chat'
}

function resetAvaChat() {
  avaMessages.value = []
  avaView.value = 'chat'
}

function buildAvaReply(prompt) {
  const p = prompt.toLowerCase()
  if (p.includes('đơn đặt hàng')) {
    return 'Em đã chuẩn bị mẫu tạo Đơn đặt hàng mới. Anh có thể chọn khách hàng, ngày giao dự kiến và danh sách sản phẩm PVC/HDPE để tạo ngay.'
  }
  if (p.includes('báo cáo')) {
    return 'Hiện có 4 báo cáo nổi bật: Tiến độ lệnh sản xuất, Sản lượng theo công đoạn, Tỷ lệ lỗi sản phẩm và Tình hình sử dụng NVL.'
  }
  if (p.includes('quy trình')) {
    return 'Quy trình sản xuất tiêu chuẩn gồm 5 công đoạn: Trộn liệu → Đùn ống → Mài cạnh → Tạo lỗ → Lắp ghép & Đóng gói.'
  }
  if (p.includes('lsx') || p.includes('lệnh sản xuất')) {
    return 'Em gợi ý tạo LSX cho Ống nhựa PVC 90 tại Nhà máy Miền Bắc với định mức NVL chuẩn theo BOM hiện hành.'
  }
  return `Em đã tiếp nhận yêu cầu "${prompt}" từ anh Quang và tổng hợp dữ liệu từ phân hệ Sản xuất để hỗ trợ tiếp.`
}

async function sendAvaPrompt(text) {
  const clean = text.trim()
  if (!clean) return
  avaMessages.value.push({ role: 'user', text: clean })
  await nextTick()
  if (avaBodyRef.value) {
    avaBodyRef.value.scrollTop = avaBodyRef.value.scrollHeight
  }
  setTimeout(async () => {
    avaMessages.value.push({ role: 'assistant', text: buildAvaReply(clean) })
    await nextTick()
    if (avaBodyRef.value) {
      avaBodyRef.value.scrollTop = avaBodyRef.value.scrollHeight
    }
  }, 180)
}

function submitAvaInput() {
  if (!avaInput.value.trim()) return
  const val = avaInput.value
  avaInput.value = ''
  sendAvaPrompt(val)
}

// ── 7. Notifications ──
const NOTIF_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'activity', label: 'Hoạt động' },
  { id: 'system', label: 'Hệ thống' },
  { id: 'news', label: 'Khuyến mãi & Tin tức' },
]
const notifTab = ref('all')
const notifications = ref(HEADER_NOTIFICATIONS.map(n => ({ ...n })))

const unreadCount = computed(() => notifications.value.filter(n => n.unread).length)
const filteredNotifications = computed(() => {
  if (notifTab.value === 'all') return notifications.value
  return notifications.value.filter(n => n.category === notifTab.value)
})

function markAllNotificationsRead() {
  notifications.value.forEach(n => { n.unread = false })
  emit('toast', 'Đã đánh dấu toàn bộ thông báo là đã đọc')
}

function openNotification(n) {
  n.unread = false
  closePanel()
  emit('toast', n.title)
}

// ── 8. Help, More, Settings, User ──
const shortcutsKind = ref('')
const shortcutItems = computed(() => {
  if (shortcutsKind.value === 'list') {
    return [
      { desc: 'Thu gọn / mở rộng thanh điều hướng trái', keys: 'Ctrl + B' },
      { desc: 'Tìm kiếm nhanh trên danh sách', keys: 'Ctrl + F' },
      { desc: 'Thêm mới bản ghi', keys: 'Ctrl + N' },
      { desc: 'Đóng hộp thoại / menu nổi', keys: 'Esc' },
    ]
  }
  return [
    { desc: 'Lưu chứng từ hiện tại', keys: 'Ctrl + S' },
    { desc: 'Lưu và thêm mới', keys: 'Ctrl + Shift + S' },
    { desc: 'Chỉnh sửa bản ghi', keys: 'Ctrl + E' },
    { desc: 'Quay lại danh sách', keys: 'Esc' },
  ]
})

const MORE_MENU_ITEMS = [
  { label: 'Bắt đầu sử dụng', icon: 'player-play', toast: 'Mở hướng dẫn bắt đầu sử dụng phân hệ Sản xuất' },
  { label: 'Giấy phép sử dụng', icon: 'shield-check', toast: 'Xem thông tin Giấy phép sử dụng MISA AMIS' },
  { label: 'Thỏa thuận mua hàng', icon: 'file-text', toast: 'Mở Thỏa thuận mua hàng MISA AMIS' },
  { label: 'Thoả thuận sử dụng', icon: 'clipboard-check', toast: 'Mở Thoả thuận sử dụng dịch vụ' },
  { label: 'Chính sách bảo vệ dữ liệu cá nhân', icon: 'lock', toast: 'Mở Chính sách bảo vệ dữ liệu cá nhân' },
  { label: 'Cho phép MISA hỗ trợ', icon: 'help-circle', toast: 'Đã mở cấu hình Cho phép MISA hỗ trợ từ xa' },
]

const profilePercent = ref(60)
const language = ref('Việt Nam')

function triggerMenuToast(msg) {
  closePanel()
  emit('toast', msg)
}

function openShortcuts(kind) {
  closePanel()
  shortcutsKind.value = kind
}

function openAvaFromHelp() {
  avaView.value = 'chat'
  activePanel.value = 'ava'
}

function openSystemSetup() {
  closePanel()
  emit('open-setup')
}

function openDisplaySettings() {
  closePanel()
  emit('open-settings')
}

function completeProfileStep() {
  profilePercent.value = Math.min(100, profilePercent.value + 20)
  emit('toast', `Đã cập nhật hồ sơ lên ${profilePercent.value}%`)
}

function toggleLanguage() {
  language.value = language.value === 'Việt Nam' ? 'English' : 'Việt Nam'
  emit('toast', `Đã chuyển ngôn ngữ hiển thị: ${language.value}`)
}

function handleGlobalPointerDown(e) {
  if (!isAnchoredPanelOpen.value) return
  const target = e.target
  if (popoverRef.value?.contains(target) || headerRef.value?.contains(target)) return
  closePanel()
}

function handleGlobalKeyDown(e) {
  if (e.key === 'Escape') {
    if (shortcutsKind.value) {
      shortcutsKind.value = ''
      return
    }
    if (activePanel.value) {
      closePanel()
    }
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handleGlobalPointerDown)
  window.addEventListener('keydown', handleGlobalKeyDown)
})

onUnmounted(() => {
  clearTimeout(searchTimer)
  document.removeEventListener('pointerdown', handleGlobalPointerDown)
  window.removeEventListener('keydown', handleGlobalKeyDown)
})
</script>

<style scoped>
.global-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--layout-header-h);
  padding: 0 16px;
  background: var(--bg-brand);
  color: var(--text-white);
  flex-shrink: 0;
  gap: 8px;
  position: relative;
  z-index: var(--z-header);
  transition: background 0.2s ease, color 0.2s ease;
}

.global-header--white {
  background: var(--bg-white);
  color: var(--text-primary);
  border-bottom: 1px solid var(--stroke-neutral-light);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.btn-icon-white--active {
  background: var(--alpha-white-300);
}
.global-header--white .btn-icon-white--active {
  background: var(--bg-neutral-hover);
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  border-radius: var(--radius-default);
  transition: opacity 0.15s ease;
}

.header-brand:hover {
  opacity: 0.92;
}

.header-logo {
  display: block;
  flex-shrink: 0;
}

.header-app-name {
  font-size: var(--text-h2);
  font-weight: var(--fw-semibold);
  line-height: var(--text-h2-lh);
  font-feature-settings: 'lnum' 1, 'tnum' 1;
}

.header-company-wrap {
  position: relative;
  min-width: 0;
}

.header-company {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: var(--btn-height);
  padding: 0 6px;
  border: none;
  border-radius: var(--radius-default);
  background: transparent;
  color: var(--text-white);
  font-size: var(--text-body-md);
  font-weight: var(--fw-medium);
  cursor: pointer;
  white-space: nowrap;
  max-width: 260px;
  transition: background 0.15s ease;
}
.header-company:hover {
  background: var(--alpha-white-200);
}
.header-company__label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.global-header--white .header-company {
  color: var(--text-primary);
}
.global-header--white .header-company:hover {
  background: var(--bg-neutral-light);
}

.global-header:not(.global-header--white) .header-svg--dark-src {
  filter: brightness(0) invert(1);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.header-search-wrap {
  position: relative;
}

.header-ai-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 240px;
  height: var(--input-height);
  padding: 0 8px;
  border-radius: var(--radius-default);
  background: var(--alpha-white-200);
  border: 1px solid var(--ai-begin-50);
  transition: background 0.15s ease, border-color 0.15s ease, width 0.2s ease;
}

.header-ai-search--focused {
  width: 280px;
  background: var(--bg-white);
  border-color: var(--stroke-brand);
}

.header-ai-search__icon {
  flex-shrink: 0;
}
.global-header:not(.global-header--white) .header-ai-search--focused .header-ai-search__icon {
  filter: brightness(0) saturate(100%) opacity(0.62);
}

.header-ai-search__input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text-white);
  font-size: var(--text-body);
  line-height: var(--text-body-lh);
}
.header-ai-search__input::placeholder {
  color: var(--ai-begin-50);
}
.header-ai-search--focused .header-ai-search__input {
  color: var(--text-primary);
}
.header-ai-search--focused .header-ai-search__input::placeholder {
  color: var(--text-hint);
}

.global-header--white .header-ai-search {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--bg-white), var(--bg-white)) padding-box,
    var(--ai-grad-600) border-box;
}
.global-header--white .header-ai-search__input {
  color: var(--text-primary);
}
.global-header--white .header-ai-search__input::placeholder {
  background: linear-gradient(140.18deg, var(--ai-begin-400) 8.87%, var(--ai-end-400) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.header-ai-search__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--icon-neutral);
  cursor: pointer;
}
.header-ai-search__clear:hover {
  background: var(--bg-neutral-hover);
}

.header-ai-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: var(--radius-sm);
  background: linear-gradient(97.76deg, var(--ai-begin-200) 8.87%, var(--ai-end-200) 100%);
  flex-shrink: 0;
}

.header-ai-badge__text {
  font-size: var(--text-caption);
  font-weight: var(--fw-medium);
  line-height: 1;
  background: linear-gradient(95.19deg, var(--ai-begin-600) 8.87%, var(--ai-end-600) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.header-search-popover {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 390px;
  max-width: calc(100vw - 24px);
  max-height: 440px;
  gap: 8px;
}

.search-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 2px 4px;
}
.search-section__title {
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
  color: var(--text-secondary);
  padding: 0 4px;
}
.search-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 4px;
}
.search-tag {
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--stroke-neutral-light);
  background: var(--bg-neutral-light);
  color: var(--text-primary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease;
}
.search-tag:hover {
  background: var(--bg-brand-light);
  border-color: var(--stroke-brand-light);
  color: var(--text-brand);
}

.search-ai-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  border-radius: var(--radius-default);
  background: var(--bg-ai-gradient-light);
}
.search-ai-card__head {
  display: flex;
  align-items: center;
  gap: 6px;
}
.search-ai-card__ava {
  border-radius: var(--radius-pill);
}
.search-ai-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 8px;
  border: none;
  border-radius: var(--radius-inner);
  background: var(--alpha-white-800);
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease;
}
.search-ai-item:hover {
  background: var(--bg-white);
}
.search-ai-item__tpl {
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  color: var(--text-primary);
}
.search-ai-item__ex {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.search-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 12px 6px;
}
.search-pop-title {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
}
.search-spinner {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid var(--stroke-neutral-light);
  border-top-color: var(--icon-brand);
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.search-empty {
  padding: 8px 12px;
  color: var(--text-secondary);
  font-size: var(--text-body);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.search-ask-ava-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid var(--stroke-brand-light);
  border-radius: var(--radius-inner);
  background: var(--bg-ai-gradient-light);
  color: var(--text-brand);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  cursor: pointer;
  text-align: left;
}

.header-tools {
  display: flex;
  align-items: center;
  gap: var(--gap-control);
}

.header-tool-group {
  display: flex;
  align-items: center;
  gap: var(--gap-control);
}

.header-divider {
  width: 1px;
  height: 16px;
  background: var(--alpha-white-300);
  flex-shrink: 0;
}

.global-header--white .header-divider {
  background: var(--stroke-neutral);
}

.global-header--white .btn-icon-white:hover {
  background: var(--bg-neutral-light);
}
.global-header--white .btn-icon-white:active {
  background: var(--bg-neutral-pressed);
}

.header-badge {
  position: absolute;
  top: 1px;
  right: 0;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--radius-pill);
  background: var(--bg-danger);
  color: var(--text-white);
  font-size: var(--text-caption);
  font-weight: var(--fw-bold);
  line-height: 16px;
  text-align: center;
  pointer-events: none;
}

.header-badge--avatar {
  top: -2px;
  right: -3px;
}

.ava-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--alpha-white-800);
  background: linear-gradient(97.76deg, var(--ai-begin-300) 8.87%, var(--ai-end-300) 100%);
  overflow: hidden;
}

.ava-badge__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.header-avatar-wrap {
  position: relative;
  display: inline-flex;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.header-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: var(--radius-pill);
  border: 1px solid var(--stroke-neutral);
  background: var(--bg-white);
  overflow: hidden;
  flex-shrink: 0;
  transition: box-shadow 0.15s ease;
}

.header-avatar__img {
  display: block;
  object-fit: cover;
  border-radius: var(--radius-pill);
}

.header-avatar-wrap:hover .header-avatar {
  box-shadow: 0 0 0 2px var(--stroke-brand-light);
}

@media (max-width: 1040px) {
  .header-ai-search {
    width: 180px;
  }
  .header-company-wrap {
    display: none;
  }
}
</style>

<style>
/* Teleported Header Drawers, Modals & Popovers (MDS Token Compliant) */
.menu-check {
  margin-left: auto;
  color: var(--icon-brand);
}

.tone-badge--brand   { background: var(--bg-brand-light);   color: var(--icon-brand); }
.tone-badge--accent  { background: var(--bg-accent-light);  color: var(--icon-accent); }
.tone-badge--warning { background: var(--bg-warning-light); color: var(--icon-warning); }
.tone-badge--info    { background: var(--bg-info-light);    color: var(--icon-info); }
.tone-badge--success { background: var(--bg-success-light); color: var(--icon-success); }
.tone-badge--danger  { background: var(--bg-danger-light);  color: var(--icon-danger); }
.tone-badge--neutral { background: var(--bg-neutral-light); color: var(--icon-neutral); }

/* MDS Drawer & Popover Transitions */
.mds-drawer-left-enter-active,
.mds-drawer-left-leave-active,
.mds-drawer-right-enter-active,
.mds-drawer-right-leave-active {
  transition: opacity 220ms cubic-bezier(0.2, 0, 0, 1);
}
.mds-drawer-left-enter-active .launcher-drawer,
.mds-drawer-left-leave-active .launcher-drawer,
.mds-drawer-right-enter-active .ava-drawer,
.mds-drawer-right-leave-active .ava-drawer {
  transition: transform 250ms cubic-bezier(0.2, 0, 0, 1);
}
.mds-drawer-left-enter-from,
.mds-drawer-left-leave-to,
.mds-drawer-right-enter-from,
.mds-drawer-right-leave-to {
  opacity: 0;
}
.mds-drawer-left-enter-from .launcher-drawer,
.mds-drawer-left-leave-to .launcher-drawer {
  transform: translateX(-100%);
}
.mds-drawer-right-enter-from .ava-drawer,
.mds-drawer-right-leave-to .ava-drawer {
  transform: translateX(100%);
}

.mds-pop-enter-active,
.mds-pop-leave-active {
  transition:
    opacity 160ms cubic-bezier(0.2, 0, 0, 1),
    transform 160ms cubic-bezier(0.2, 0, 0, 1);
}
.mds-pop-enter-from,
.mds-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-dialog);
  background: var(--alpha-black-400);
  display: flex;
  justify-content: flex-start;
}
.drawer-backdrop--right {
  z-index: var(--z-side-panel);
  justify-content: flex-end;
}

/* App Launcher Drawer */
.launcher-drawer {
  width: 640px;
  max-width: 94vw;
  height: 100%;
  background: var(--neutral-100);
  box-shadow: var(--shadow-dialog);
  display: flex;
  flex-direction: column;
}
.launcher-drawer__top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  background: var(--bg-white);
  border-bottom: 1px solid var(--stroke-neutral-light);
}
.launcher-close-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-pill);
  border: none;
  background: var(--danger-600);
  color: var(--text-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.launcher-search-box {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--radius-default);
  border: 1px solid var(--stroke-neutral);
  background: var(--bg-white);
  color: var(--icon-neutral);
}
.launcher-search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text-primary);
}
.launcher-search-clear {
  border: none;
  background: transparent;
  color: var(--icon-neutral);
  cursor: pointer;
  display: inline-flex;
}
.launcher-drawer__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.launcher-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.launcher-section__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.launcher-section__title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-body-md);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.launcher-group-badge {
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  background: var(--danger-600);
  color: var(--text-white);
  font-size: 10px;
  font-weight: var(--fw-bold);
}
.launcher-market-link {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  border: none;
  background: transparent;
  color: var(--text-link-default);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  cursor: pointer;
}
.launcher-recent-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
}
.launcher-recent-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 6px;
  border-radius: var(--radius-default);
  border: 1px solid transparent;
  background: var(--bg-white);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.launcher-recent-tile:hover,
.launcher-recent-tile--current {
  border-color: var(--stroke-brand-light);
  box-shadow: var(--shadow-all-4);
}
.launcher-recent-tile__name {
  font-size: var(--text-sm);
  font-weight: var(--fw-medium);
  color: var(--text-primary);
  text-align: center;
}
.launcher-app-icon {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-default);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.launcher-app-icon--sm {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-inner);
}
.launcher-tile-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--radius-pill);
  background: var(--danger-600);
  color: var(--text-white);
  font-size: 10px;
  font-weight: var(--fw-bold);
  line-height: 16px;
  text-align: center;
}
.launcher-lock-badge {
  position: absolute;
  bottom: -3px;
  right: -3px;
  width: 14px;
  height: 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-white);
  color: var(--text-secondary);
  box-shadow: var(--shadow-all-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.launcher-app-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.launcher-app-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-default);
  border: 1px solid transparent;
  background: var(--bg-white);
  cursor: pointer;
  text-align: left;
  transition: background 0.12s ease, border-color 0.12s ease;
}
.launcher-app-btn:hover,
.launcher-app-btn--current {
  background: var(--bg-brand-light);
  border-color: var(--stroke-brand-light);
}
.launcher-app-btn__label {
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.launcher-drawer__footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--bg-white);
  border-top: 1px solid var(--stroke-neutral-light);
}
.launcher-empty {
  padding: 24px;
  text-align: center;
  color: var(--text-secondary);
}

/* Shared Modal Styles for Header Dialogs */
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-dialog);
  background: rgba(16, 20, 27, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.dialog {
  max-width: 100%;
  max-height: 90vh;
  background: var(--bg-white);
  border-radius: var(--radius-dialog);
  box-shadow: var(--shadow-dialog);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.dialog--sm {
  width: 560px;
}
.dialog--lg {
  width: 960px;
}
.dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 14px;
  gap: 12px;
}
.dialog__body {
  padding: 0 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
}
.dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control);
  padding: 12px 24px;
  background: var(--neutral-100);
  border-top: 1px solid var(--stroke-divider);
}

.field-label {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.factory-search-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  height: var(--input-height);
  padding: 0 12px;
  border: 1px solid var(--stroke-neutral);
  border-radius: var(--radius-default);
  color: var(--icon-neutral);
}
.factory-search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
}
.factory-table-wrap,
.stock-table-wrap {
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
  max-height: 340px;
  overflow: auto;
}
.factory-table {
  width: 100%;
  border-collapse: collapse;
}
.factory-table thead th {
  position: sticky;
  top: 0;
  height: 36px;
  padding: 0 12px;
  background: var(--dt-header-bg);
  color: var(--text-primary);
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  text-align: left;
  border-bottom: 1px solid var(--stroke-neutral-light);
}
.factory-table tbody td {
  height: 38px;
  padding: 0 12px;
  border-bottom: 1px solid var(--stroke-neutral-light);
  font-size: var(--text-body);
}
.factory-table__row {
  cursor: pointer;
}
.factory-table__row:hover {
  background: var(--bg-brand-light);
}
.factory-table__row--selected {
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}
.factory-name-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Stock Lookup */
.stock-head-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.stock-source-badge {
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background: var(--bg-neutral-light);
  color: var(--text-secondary);
  font-size: var(--text-sm);
}
.stock-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.stock-filters {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.stock-filter-input {
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--input-height);
  padding: 0 10px;
  min-width: 220px;
  flex: 1;
  border: 1px solid var(--stroke-neutral);
  border-radius: var(--radius-default);
  color: var(--icon-neutral);
}
.stock-filter-input input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
}
.stock-select-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-body);
  color: var(--text-secondary);
}
.stock-select {
  height: var(--input-height);
  padding: 0 8px;
  border: 1px solid var(--stroke-neutral);
  border-radius: var(--radius-default);
  background: var(--bg-white);
  color: var(--text-primary);
}
.stock-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-body);
  cursor: pointer;
}
.stock-checkbox input {
  accent-color: var(--bg-brand);
}
.stock-code {
  font-weight: var(--fw-medium);
  color: var(--text-brand);
}
.stock-zero {
  color: var(--text-danger);
}
.stock-empty {
  text-align: center;
  color: var(--text-secondary);
  padding: 20px !important;
}
.stock-footer {
  justify-content: space-between;
}
.stock-total {
  font-size: var(--text-body);
  color: var(--text-secondary);
}

/* AVA Right Drawer */
.ava-drawer {
  width: 400px;
  max-width: 94vw;
  height: 100%;
  background: var(--bg-white);
  box-shadow: var(--shadow-left-8);
  display: flex;
  flex-direction: column;
}
.ava-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid var(--stroke-neutral-light);
}
.ava-drawer__head-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ava-head-img {
  border-radius: var(--radius-pill);
}
.ava-head-title {
  font-size: var(--text-body-md);
  font-weight: var(--fw-semibold);
}
.ava-head-sub {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.ava-drawer__head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.ava-drawer__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ava-welcome {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 10px 0 4px;
}
.ava-welcome__img {
  border-radius: var(--radius-pill);
}
.ava-welcome__title {
  font-size: var(--text-body-md);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.ava-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ava-chip {
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--stroke-brand-light);
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  cursor: pointer;
}
.ava-chip:hover {
  background: var(--bg-brand-light-hover);
}
.ava-messages {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ava-msg {
  display: flex;
}
.ava-msg--user {
  justify-content: flex-end;
}
.ava-msg--assistant {
  justify-content: flex-start;
}
.ava-msg__bubble {
  max-width: 86%;
  padding: 8px 12px;
  border-radius: var(--radius-default);
  font-size: var(--text-body);
  line-height: var(--text-body-lh);
}
.ava-msg--user .ava-msg__bubble {
  background: var(--bg-brand);
  color: var(--text-white);
}
.ava-msg--assistant .ava-msg__bubble {
  background: var(--bg-neutral-light);
  color: var(--text-primary);
}
.ava-composer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border-top: 1px solid var(--stroke-neutral-light);
}
.ava-composer__input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--stroke-neutral);
  border-radius: var(--radius-default);
  outline: none;
}
.ava-composer__input:focus {
  border-color: var(--stroke-brand);
}
.ava-composer__send {
  min-width: 38px;
  padding: 0 10px;
}
.ava-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--stroke-neutral-light);
  padding-bottom: 8px;
}
.ava-tab {
  padding: 5px 10px;
  border: none;
  border-radius: var(--radius-inner);
  background: transparent;
  color: var(--text-secondary);
  font-weight: var(--fw-medium);
  cursor: pointer;
}
.ava-tab--active {
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}
.ava-agent-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ava-agent-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
  background: var(--bg-white);
  text-align: left;
  cursor: pointer;
}
.ava-agent-row:hover,
.ava-agent-row--active {
  background: var(--bg-brand-light);
  border-color: var(--stroke-brand-light);
}
.ava-agent-row__dot {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-pill);
  background: var(--bg-ai-gradient-light);
  color: var(--icon-brand);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ava-agent-row__name {
  font-weight: var(--fw-semibold);
}
.ava-agent-row__desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.ava-mentions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ava-mentions__title {
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
  color: var(--text-secondary);
}
.ava-mention-chip {
  padding: 6px 10px;
  border: none;
  border-radius: var(--radius-inner);
  background: var(--bg-neutral-light);
  color: var(--text-primary);
  text-align: left;
  font-size: var(--text-sm);
  cursor: pointer;
}
.ava-mention-chip:hover {
  background: var(--bg-brand-light);
  color: var(--text-brand);
}

/* Anchored Popover Shell */
.header-popover {
  position: fixed;
  z-index: var(--z-header-pop);
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 70px);
  overflow-y: auto;
  padding: 10px;
  background: var(--bg-white);
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-dialog);
  box-shadow: var(--shadow-popover);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.header-popover--reminders {
  padding: 14px;
  gap: 12px;
  background: var(--bg-ai-gradient-light);
}
.header-popover--notifications {
  padding: 12px;
  gap: 8px;
}

.pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.pop-head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.pop-info-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-default);
  background: var(--bg-info-light);
  color: var(--text-info);
  font-size: var(--text-body);
}
.pop-jobs-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pop-job-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
}
.pop-job-item__name {
  font-weight: var(--fw-medium);
}
.pop-job-item__meta {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* Reminders */
.rem-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}
.rem-head__left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.rem-ava {
  border-radius: var(--radius-pill);
}
.rem-title {
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.rem-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.rem-refresh {
  border: none;
  background: transparent;
  color: var(--icon-brand);
  cursor: pointer;
  display: inline-flex;
}
.rem-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.rem-section__label {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.rem-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.rem-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.rem-card {
  padding: 10px;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-card);
  background: var(--bg-white);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  cursor: pointer;
  transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
.rem-card:hover {
  border-color: var(--stroke-brand-light);
}
.rem-card--row {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.rem-card__count {
  font-size: var(--text-h2);
  font-weight: var(--fw-bold);
  line-height: 1.2;
}
.rem-card__count--sm {
  font-size: var(--text-body-md);
}
.rem-card__label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.rem-count--danger  { color: var(--text-danger); }
.rem-count--warning { color: var(--text-warning); }
.rem-count--info    { color: var(--text-info); }
.rem-count--accent  { color: var(--text-accent); }
.rem-unstarted {
  padding: 10px 12px;
  border-radius: var(--radius-card);
  background: var(--bg-white);
  border: 1px solid var(--stroke-neutral-light);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.rem-unstarted__title {
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
  color: var(--text-secondary);
}
.rem-unstarted__row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.rem-mini {
  border: none;
  background: var(--bg-neutral-light);
  border-radius: var(--radius-inner);
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  cursor: pointer;
}
.rem-mini:hover {
  background: var(--bg-brand-light);
}
.rem-mini__val {
  font-weight: var(--fw-bold);
  color: var(--text-primary);
}
.rem-mini__lbl {
  font-size: var(--text-sm);
  line-height: var(--text-sm-lh);
  color: var(--text-secondary);
}
.rem-footer {
  display: flex;
  justify-content: flex-end;
}

/* Notifications */
.notif-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--stroke-neutral-light);
}
.notif-tab {
  padding: 6px 8px;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  font-size: var(--text-sm);
  font-weight: var(--fw-medium);
  color: var(--text-secondary);
  cursor: pointer;
  white-space: nowrap;
}
.notif-tab--active {
  color: var(--text-brand);
  border-bottom-color: var(--stroke-brand);
  font-weight: var(--fw-semibold);
}
.notif-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 330px;
  overflow-y: auto;
}
.notif-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
  background: var(--bg-white);
  text-align: left;
  cursor: pointer;
}
.notif-item--unread {
  background: var(--info-50);
  border-color: var(--info-200);
}
.notif-item:hover {
  border-color: var(--stroke-brand-light);
}
.notif-item__title {
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.notif-item__detail {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.notif-item__time {
  font-size: var(--text-sm);
  color: var(--text-hint);
}
.notif-footer {
  text-align: right;
  font-size: var(--text-sm);
  color: var(--text-hint);
}

/* Menu Headers & Help / User */
.pop-menu-title {
  padding: 4px 12px;
  font-size: var(--text-body-md);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.pop-menu-sub {
  padding: 2px 12px;
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
  color: var(--text-secondary);
}
.help-shortcut-row {
  cursor: default;
  white-space: normal;
}
.help-shortcut-row:hover {
  background: transparent;
}
.inline-link {
  border: none;
  background: transparent;
  padding: 0;
  color: var(--text-link);
  font-weight: var(--fw-semibold);
  cursor: pointer;
  text-decoration: underline;
}
.help-ava-icon {
  border-radius: var(--radius-pill);
}

.user-pop-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 6px 6px;
}
.user-pop-avatar {
  border-radius: var(--radius-pill);
  border: 1px solid var(--stroke-neutral-light);
}
.user-pop-name {
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}
.user-pop-email {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
.user-profile-box {
  padding: 10px 12px;
  border-radius: var(--radius-default);
  background: var(--bg-neutral-light);
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
}
.user-profile-box__title {
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
}
.user-profile-segments {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 3px;
  width: 100%;
}
.user-profile-seg {
  height: 5px;
  border-radius: 2px;
  background: var(--neutral-300);
}
.user-profile-seg--filled {
  background: var(--bg-brand);
}
.user-profile-box__desc {
  font-size: var(--text-sm);
  line-height: var(--text-sm-lh);
  color: var(--text-secondary);
}
.user-company-btn__text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-logout-btn {
  color: var(--text-danger);
}
.user-logout-btn svg {
  color: var(--icon-danger);
}

.shortcut-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.shortcut-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: var(--radius-default);
  background: var(--bg-neutral-light);
}
.shortcut-kbd {
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--stroke-neutral);
  background: var(--bg-white);
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
}
</style>
