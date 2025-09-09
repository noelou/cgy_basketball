<template>
	<form @submit.prevent="login">
		<div>
			<label for="email-input">Email</label>
			<input id="email-input" type="text" v-model="email" />
		</div>
		<div>
			<label for="password-input">Password</label>
			<input id="password-input" type="password" v-model="password" />
		</div>
		<div>
			<button>Login</button>
		</div>

		<p>{{ errorMessage }}</p>
	</form>
</template>

<script setup>
	import { ref, onMounted } from 'vue'
	import { useRouter } from 'vue-router'
	import { supabase } from '/src/lib/supabaseClient.js'

	const email = ref('')
	const password = ref('')
	const errorMessage = ref('')
	const router = useRouter()

	async function login() {
		console.log('login')
		const { data, error } = await supabase.auth.signInWithPassword({
			email: email.value,
			password: password.value
		})

		if (error) {
			errorMessage.value = error.message
			console.log(errorMessage.value)
		} else {
		    console.log("User:", data.user); // user info from auth.users
		    console.log("Session:", data.session); // JWT token
		    router.push('/')
		}
	}

	onMounted(async ()=> {
		const { data } = await supabase.auth.getSession()
		console.log(data.session)
	})
</script>