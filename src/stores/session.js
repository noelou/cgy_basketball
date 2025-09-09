import { defineStore } from 'pinia'
import { supabase } from '/src/lib/supabaseClient.js'

export const useSessionStore = defineStore('session', {
	state: () => ({
		session: null,
		user: null
	}),
	actions: {
		async loadSession() {
			const { data } = await supabase.auth.getSession()
			this.session = data.session
			this.user = data.session?.user ?? null

			// Listen for login/logout changes
			supabase.auth.onAuthStateChange((_event, newSession) => {
	        	this.session = newSession
	        	this.user = newSession?.user ?? null
	      	})
		},
		async logout() {
			await supabase.auth.signOut()
			this.session = null
      		this.user = null
		}
	}
})