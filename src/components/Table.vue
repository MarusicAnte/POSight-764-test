<template>
  <div class="card">
    <!-- FormKit wrapper -->
    <FormKit type="form" @node="setFormNode" @submit="handleSubmit" submit-label="Save">
      <DataTable :value="products" tableStyle="min-width: 80rem">
        <Column field="code" header="Code">
          <template #body="slotProps">
            <FormKit
              type="text"
              :name="`code-${slotProps.index}`"
              :value="slotProps.data.code"
              validation="required|length:3"
              validation-visibility="live"
              outer-class="w-60"
            />
          </template>
        </Column>

        <Column field="name" header="Name">
          <template #body="slotProps">
            <FormKit
              type="text"
              :name="`name-${slotProps.index}`"
              :value="slotProps.data.name"
              validation="required"
              validation-visibility="live"
              outer-class="w-60"
            />
          </template>
        </Column>

        <Column field="category" header="Category">
          <template #body="slotProps">
            <FormKit
              type="text"
              :name="`category-${slotProps.index}`"
              :value="slotProps.data.category"
              validation="required"
              validation-visibility="live"
              outer-class="w-60"
            />
          </template>
        </Column>

        <Column field="quantity" header="Quantity">
          <template #body="slotProps">
            <FormKit
              type="number"
              :name="`quantity-${slotProps.index}`"
              :value="slotProps.data.quantity"
              validation="required|number|min:0"
              validation-visibility="live"
              outer-class="w-60"
            />
          </template>
        </Column>
      </DataTable>
    </FormKit>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { ProductService } from '@/services/ProductService'
import { DataTable, Column } from 'primevue'
import { FormKit } from '@formkit/vue'

const products = ref()

const formNode = ref(null)

function setFormNode(node) {
  formNode.value = node
}

onMounted(() => {
  ProductService.getProductsMini().then((data) => {
    products.value = data
  })
})

function handleSubmit() {
  console.log('Simulacija backend greške')

  if (formNode.value) {
    formNode.value.setErrors({
      'category-2': '"Category" field is incorrect !',
      'name-3': '"Name" field is incorrect !',
    })
  } else {
    console.error('formNode nije dostupan!')
  }
}
</script>
