import { defineStore } from 'pinia'
import { supabase } from '/src/lib/supabaseClient.js'

export const usePlayerStore = defineStore('player', {
	state: () => ({
	    players: [],
	    loading: false,
	    error: null,
	    page: 0,
	    hasMore: true
	}),
	actions: {
		async fetchPlayers({ offset = 0, limit = 5 } = {}) {
			if (!this.hasMore || this.loading) return

			this.loading = true
			this.error = null

		    try {
		    	const { data, error } = await supabase.from('cgy_basketball_players_info').select('*').range(offset, offset + limit - 1)

		    	if (error) throw error // makes Supabase error go to catch block

		    	if (offset === 0) {
			      // First fetch (initial load)
			      this.players = data
			    } else {
			    	console.log(offset)
			      // "Load more" → append new players
			      this.players = [...this.players, ...data]
			    }

		    } catch (err) {
		    	this.error = err.message || 'Unexpected error'
		    	console.log(this.error)
		    } finally {
		    	// Always runs, no matter what
    			this.loading = false
		    }
		},

		async addPlayer(playerData) {
			this.loading = true
			this.error = null

		    try {
		    	const { data, error } = await supabase
			        .from('cgy_basketball_players_info')
			        .insert(playerData)
			        .select() // 👈 this makes Supabase return the inserted rows

			    if (error) throw error
			    this.players.push(...data)
		    } catch (err) {
		    	this.error = err.message || 'Unexpected error'
		    	console.log(this.error)
		    } finally {
		    	// Always runs, no matter what
    			this.loading = false
		    }
		},

		async removePlayer(playerId) {
			this.loading = true
			this.error = null

			try {
				const { error } = await supabase
				  .from('cgy_basketball_players_info')
				  .delete()
				  .eq('id', playerId)
				  .select() // 👈 this makes Supabase return the inserted rows

				if (error) throw error
			    this.players = this.players.filter(p => p.id !== playerId);
			} catch (err) {
		    	this.error = err.message || 'Unexpected error'
		    	console.log(this.error)
		    } finally {
		    	// Always runs, no matter what
    			this.loading = false
		    }
		}
	}
})