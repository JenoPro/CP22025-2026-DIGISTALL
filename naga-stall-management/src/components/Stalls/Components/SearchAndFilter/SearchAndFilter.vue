<template>
  <div class="search-filter-container">
    <div class="search-filter-section">
      <v-row>
        <!-- Search Bar -->
        <v-col cols="12" md="8">
          <v-text-field
            v-model="searchQuery"
            label="Search stalls"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            clearable
            hide-details
            class="search-field"
            @input="onSearchInput"
            placeholder="Search by stall number, location, or description"
          ></v-text-field>
        </v-col>

        <!-- Filter Toggle Button -->
        <v-col cols="12" md="4" class="d-flex align-center justify-end">
          <div class="filter-container" ref="filterContainer">
            <button
              class="filter-btn"
              :class="{ 'filter-active': showFilterPanel }"
              @click="toggleFilter"
            >
              <v-icon icon="mdi-filter-variant" size="small" class="mr-2"></v-icon>
              Filter
              <v-badge
                v-if="activeFiltersCount > 0"
                :content="activeFiltersCount"
                color="error"
                inline
                class="ml-2"
              ></v-badge>
              <v-icon
                :icon="showFilterPanel ? 'mdi-chevron-up' : 'mdi-chevron-down'"
                size="small"
                class="ml-2"
              ></v-icon>
            </button>

            <!-- Filter Dropdown Panel -->
            <transition name="slide-fade">
              <div v-if="showFilterPanel" class="filter-dropdown" @click.stop>
                <div class="filter-header">
                  <h4>Filter Options</h4>
                  <v-btn
                    icon="mdi-close"
                    variant="text"
                    size="small"
                    @click="showFilterPanel = false"
                    class="close-btn"
                  ></v-btn>
                </div>

                <div class="filter-content">
                  <!-- Floor Filter -->
                  <div class="filter-group">
                    <label class="filter-label">Floor</label>
                    <v-select
                      v-model="selectedFloor"
                      :items="floorOptions"
                      placeholder="Select floor"
                      variant="outlined"
                      clearable
                      hide-details
                      density="compact"
                      class="filter-select"
                    ></v-select>
                  </div>

                  <!-- Section Filter -->
                  <div class="filter-group">
                    <label class="filter-label">Section</label>
                    <v-select
                      v-model="selectedSection"
                      :items="sectionOptions"
                      placeholder="Select section"
                      variant="outlined"
                      clearable
                      hide-details
                      density="compact"
                      class="filter-select"
                    ></v-select>
                  </div>

                  <!-- Location Filter -->
                  <div class="filter-group">
                    <label class="filter-label">Location</label>
                    <v-select
                      v-model="selectedLocation"
                      :items="locationOptions"
                      placeholder="Select location"
                      variant="outlined"
                      clearable
                      hide-details
                      density="compact"
                      class="filter-select"
                    ></v-select>
                  </div>

                  <!-- Price Type Filter -->
                  <div class="filter-group">
                    <label class="filter-label">Price Type</label>
                    <v-select
                      v-model="selectedPriceType"
                      :items="priceTypeOptions"
                      placeholder="Select price type"
                      variant="outlined"
                      clearable
                      hide-details
                      density="compact"
                      class="filter-select"
                    ></v-select>
                  </div>
                </div>

                <!-- Filter Actions -->
                <div class="filter-actions">
                  <v-btn
                    variant="outlined"
                    color="grey"
                    size="small"
                    @click="clearAllFilters"
                    class="action-btn"
                    :disabled="activeFiltersCount === 0"
                  >
                    Clear All
                  </v-btn>
                  <v-btn
                    variant="flat"
                    color="primary"
                    size="small"
                    @click="applyFilters"
                    class="action-btn"
                  >
                    Apply ({{ resultCount }})
                  </v-btn>
                </div>
              </div>
            </transition>
          </div>
        </v-col>
      </v-row>

      <!-- Active Filters Display -->
      <div v-if="activeFilters.length > 0" class="active-filters-row">
        <div class="active-filters-label">Active filters:</div>
        <div class="active-filters-chips">
          <v-chip
            v-for="filter in activeFilters"
            :key="filter.key"
            size="small"
            closable
            @click:close="removeFilter(filter.key)"
            class="filter-chip"
          >
            {{ filter.label }}: {{ filter.value }}
          </v-chip>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="../SearchAndFilter/SearchAndFilter.js"></script>
<style scoped src="../SearchAndFilter/SearchAndFilterStyle.css"></style>
