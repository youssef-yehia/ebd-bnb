import {
    getAllListings,
    getListingById,
    addListing,
    updateListing,
    removeListing,
} from '../models/listing.js';

export async function handleGetAll(req, res) {
    res.json(await getAllListings());
}

export async function handleGetOne(req, res) {
    const listing = await getListingById(req.params.id);
    if (!listing) {
        return res.status(404).json({ error: 'Listing not found' });
    }
    res.json(listing);
}

export async function handleCreate(req, res) {
    const data = req.body || {};
    if (!data.title || data.pricepernight == null) {
        return res.status(400).json({ error: 'title and pricepernight are required' });
    }
    const listing = await addListing({ title: data.title, pricePerNight: data.pricepernight });
    res.status(201).json(listing);
}

export async function handleUpdate(req, res) {
    const data = req.body || {};
    if (!data.title || data.pricepernight == null) {
        return res.status(400).json({ error: 'title and pricepernight are required' });
    }
    const listing = await updateListing(req.params.id, {
        title: data.title,
        pricePerNight: data.pricepernight,
    });
    if (!listing) {
        return res.status(404).json({ error: 'Listing not found' });
    }
    res.json(listing);
}

export async function handleDelete(req, res) {
    const removed = await removeListing(req.params.id);
    if (!removed) {
        return res.status(404).json({ error: 'Listing not found' });
    }
    res.status(204).end();
}
