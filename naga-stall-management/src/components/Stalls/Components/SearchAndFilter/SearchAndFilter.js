export default {
  name: 'SearchFilter',
  props: {
    stallsData: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  data() {
    return {
      searchQuery: '',
      selectedFloor: null,
      selectedSection: null,
      selectedLocation: null,
      selectedPriceType: null,
      showFilterPanel: false,
    }
  },
  computed: {
    floorOptions() {
      return [...new Set(this.stallsData.map((stall) => stall.floor))].sort()
    },
    sectionOptions() {
      return [...new Set(this.stallsData.map((stall) => stall.section))].sort()
    },
    locationOptions() {
      return [...new Set(this.stallsData.map((stall) => stall.location))].sort()
    },
    priceTypeOptions() {
      const types = this.stallsData.map((stall) => {
        if (stall.price.includes('Raffle')) return 'Raffle'
        if (stall.price.includes('Auction')) return 'Auction'
        return 'Other'
      })
      return [...new Set(types)].sort()
    },
    activeFiltersCount() {
      let count = 0
      if (this.selectedFloor) count++
      if (this.selectedSection) count++
      if (this.selectedLocation) count++
      if (this.selectedPriceType) count++
      return count
    },
    activeFilters() {
      const filters = []
      if (this.selectedFloor) filters.push({ key: 'floor', label: 'Floor', value: this.selectedFloor })
      if (this.selectedSection) filters.push({ key: 'section', label: 'Section', value: this.selectedSection })
      if (this.selectedLocation) filters.push({ key: 'location', label: 'Location', value: this.selectedLocation })
      if (this.selectedPriceType) filters.push({ key: 'priceType', label: 'Price Type', value: this.selectedPriceType })
      return filters
    },
    filteredStalls() {
      return this.stallsData.filter((stall) => {
        const matchesSearch =
          !this.searchQuery ||
          stall.stallNumber.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          stall.location.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          stall.description.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          stall.section.toLowerCase().includes(this.searchQuery.toLowerCase())

        const matchesFloor = !this.selectedFloor || stall.floor === this.selectedFloor
        const matchesSection = !this.selectedSection || stall.section === this.selectedSection
        const matchesLocation = !this.selectedLocation || stall.location === this.selectedLocation
        const matchesPriceType =
          !this.selectedPriceType ||
          (this.selectedPriceType === 'Raffle' && stall.price.includes('Raffle')) ||
          (this.selectedPriceType === 'Auction' && stall.price.includes('Auction'))

        return (
          matchesSearch && matchesFloor && matchesSection && matchesLocation && matchesPriceType
        )
      })
    },
    resultCount() {
      return this.filteredStalls.length
    },
  },
  watch: {
    filteredStalls: {
      handler(newFilteredStalls) {
        this.$emit('filtered-stalls', newFilteredStalls)
      },
      immediate: true,
    },
  },
  mounted() {
    // Close filter panel when clicking outside
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    toggleFilter() {
      this.showFilterPanel = !this.showFilterPanel
    },
    handleClickOutside(event) {
      if (this.$refs.filterContainer && !this.$refs.filterContainer.contains(event.target)) {
        this.showFilterPanel = false
      }
    },
    clearAllFilters() {
      this.searchQuery = ''
      this.selectedFloor = null
      this.selectedSection = null
      this.selectedLocation = null
      this.selectedPriceType = null
      this.showFilterPanel = false
      this.$emit('filtered-stalls', this.stallsData)
    },
    removeFilter(filterKey) {
      switch (filterKey) {
        case 'floor':
          this.selectedFloor = null
          break
        case 'section':
          this.selectedSection = null
          break
        case 'location':
          this.selectedLocation = null
          break
        case 'priceType':
          this.selectedPriceType = null
          break
      }
    },
    applyFilters() {
      this.showFilterPanel = false
      // Filters are automatically applied through computed properties
    },
  },
}